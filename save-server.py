#!/usr/bin/env python3
"""
Simple save server for handling quick save requests
This allows the floating save button to execute the save.sh script
"""

import http.server
import socketserver
import json
import subprocess
import os
from urllib.parse import urlparse, parse_qs
import threading
import time

class SaveHandler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path == '/api/save':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data.decode('utf-8'))
                message = data.get('message', 'Quick save from dashboard')
                
                # Execute the save script
                result = subprocess.run(['./save.sh', message], 
                                      capture_output=True, 
                                      text=True, 
                                      cwd='/workspaces/azulo-apps-2025.1')
                
                if result.returncode == 0:
                    response = {
                        'status': 'success',
                        'message': 'Changes saved successfully',
                        'output': result.stdout
                    }
                    self.send_response(200)
                else:
                    response = {
                        'status': 'error', 
                        'message': 'Failed to save changes',
                        'error': result.stderr
                    }
                    self.send_response(500)
                
                self.send_header('Content-type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
                self.send_header('Access-Control-Allow-Headers', 'Content-Type')
                self.end_headers()
                
                self.wfile.write(json.dumps(response).encode('utf-8'))
                
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                
                error_response = {
                    'status': 'error',
                    'message': f'Server error: {str(e)}'
                }
                self.wfile.write(json.dumps(error_response).encode('utf-8'))
        else:
            super().do_POST()
    
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

if __name__ == "__main__":
    PORT = 8001
    
    with socketserver.TCPServer(("", PORT), SaveHandler) as httpd:
        print(f"💾 Save server running on http://localhost:{PORT}")
        print(f"🔗 API endpoint: http://localhost:{PORT}/api/save")
        print(f"📁 Working directory: {os.getcwd()}")
        print("Press Ctrl+C to stop")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Save server stopped")