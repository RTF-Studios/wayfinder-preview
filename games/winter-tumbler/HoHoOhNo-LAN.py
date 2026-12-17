"""Ho Ho Oh No v1.70 LAN relay. Python 3.10+; pip install websockets>=14.
Run beside HoHoOhNo-v1.70.html: python HoHoOhNo-LAN.py
Then open http://HOST_IP:8765/ on each machine. Dedicated host is a separate
game tab, not this relay; leave that tab open. No accounts or persistence.
"""
import argparse, asyncio, json, re, socket
from pathlib import Path
from websockets.asyncio.server import serve
from websockets.exceptions import ConnectionClosed
from websockets.http11 import Response
from websockets.datastructures import Headers

ROOT=Path(__file__).resolve().parent
ROOM=re.compile(r'^realtime:hho-online-v170-[A-Z]{6}$')
rooms={}
async def request(conn, req):
    if req.path == '/relay':
        return None
    if req.path == '/':
        return Response(302,'Found',Headers([('Location','/?lan=1'),('Content-Length','0')]),b'')
    if req.path == '/?lan=1':
        path=ROOT/'HoHoOhNo-v1.70.html'
        if path.is_file():
            data=path.read_bytes()
            return Response(200,'OK',Headers([('Content-Type','text/html; charset=utf-8'),('Content-Length',str(len(data))),('Cache-Control','no-store')]),data)
    return conn.respond(404,'Not found')

async def handler(ws):
    topic=None
    try:
        async for raw in ws:
            try: m=json.loads(raw)
            except (ValueError,TypeError): continue
            if not isinstance(m,dict): continue
            event=m.get('event'); t=m.get('topic'); ref=m.get('ref')
            if event=='heartbeat' and t=='phoenix':
                await ws.send(json.dumps({'event':'phx_reply','ref':ref,'payload':{'status':'ok'}}));continue
            if event=='phx_join' and isinstance(t,str) and ROOM.fullmatch(t) and topic is None:
                if len(rooms)>=64 and t not in rooms or len(rooms.get(t,set()))>=8:
                    await ws.send(json.dumps({'event':'phx_reply','ref':ref,'payload':{'status':'error'}}));continue
                topic=t;rooms.setdefault(t,set()).add(ws)
                await ws.send(json.dumps({'event':'phx_reply','ref':ref,'payload':{'status':'ok'}}));continue
            if event=='broadcast' and topic and t==topic:
                for other in tuple(rooms.get(topic,())):
                    if other is not ws:
                        # Don't queue stale state on a slow receiver.
                        if other.transport.get_write_buffer_size()>262144: continue
                        try: await other.send(raw)
                        except ConnectionClosed: pass
    except ConnectionClosed: pass
    finally:
        if topic in rooms:
            rooms[topic].discard(ws)
            if not rooms[topic]: del rooms[topic]

async def main():
    ap=argparse.ArgumentParser();ap.add_argument('--port',type=int,default=8765);ap.add_argument('--bind',default='0.0.0.0');a=ap.parse_args()
    print(f'Ho Ho Oh No LAN relay: http://localhost:{a.port}/ (other devices use host LAN IP)',flush=True)
    try: print('Possible LAN IP:',socket.gethostbyname(socket.gethostname()),flush=True)
    except OSError: pass
    async with serve(handler,a.bind,a.port,process_request=request,max_size=1_000_000,max_queue=16,ping_interval=20):
        await asyncio.Future()
if __name__=='__main__':
    try: asyncio.run(main())
    except KeyboardInterrupt: pass
