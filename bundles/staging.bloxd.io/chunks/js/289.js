export const id = 289;
export const ids = [289];
export const modules = {
  42232: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Sx
    });
    var rx = Ox(5801);
    const Kx = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];

    function hx(xx) {
      return new Promise(((Hx, Ox) => {
        xx.onsuccess = () => {
          Hx(xx.result)
        }, xx.onerror = () => {
          Ox(xx.error)
        }
      }))
    }

    function cx(xx) {
      return new Promise(((Hx, Ox) => {
        xx.oncomplete = () => {
          Hx()
        }, xx.onerror = () => {
          Ox(xx.error)
        }, xx.onabort = () => {
          var Hx;
          Ox(null !== (Hx = xx.error) && void 0 !== Hx ? Hx : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function Jx(xx) {
      return IDBKeyRange.bound([xx], [xx, []])
    }

    function tx(xx, Hx) {
      return IDBKeyRange.bound([xx, Hx], [xx, Hx, []])
    }
    class Sx {
      constructor() {
        this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
      }
      get working() {
        return !this.failed
      }
      static get supported() {
        try {
          return "undefined" !== typeof indexedDB
        } catch {
          return !1
        }
      }
      putRecording(xx) {
        this.write(["recordings"], (Hx => {
          Hx.objectStore("recordings").put(xx)
        }))
      }
      putVideoSequence(xx, Hx, Ox) {
        this.write(["recordings", "videoSequences"], (rx => {
          rx.objectStore("recordings").put(xx), rx.objectStore("videoSequences").put({
            recordingId: xx.recordingId,
            segmentId: Hx,
            sequence: Ox
          })
        }))
      }
      appendVideo(xx, Hx) {
        this.write(["videoHeaders", "videoChunks"], (Ox => {
          Ox.objectStore("videoHeaders").put(xx);
          const rx = Ox.objectStore("videoChunks");
          for (const xx of Hx) rx.put(xx)
        }))
      }
      putVideoProgress(xx, Hx) {
        this.write(["videoProgress", "videoChunks"], (Ox => {
          if (Ox.objectStore("videoProgress").put(xx), Hx > 0) {
            const {
              recordingId: rx,
              segmentId: Kx
            } = xx;
            Ox.objectStore("videoChunks").delete(IDBKeyRange.bound([rx, Kx, 0], [rx, Kx, Hx], !1, !0))
          }
        }))
      }
      removeVideoChunks(xx, Hx) {
        this.write(["videoChunks"], (Ox => {
          Ox.objectStore("videoChunks").delete(tx(xx, Hx))
        }))
      }
      removeVideo(xx, Hx) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Ox => {
          Ox.objectStore("videoHeaders").delete([xx, Hx]), Ox.objectStore("videoChunks").delete(tx(xx, Hx)), Ox.objectStore("videoSequences").delete([xx, Hx]), Ox.objectStore("videoProgress").delete([xx, Hx])
        }))
      }
      putTelemetry(xx) {
        this.write(["telemetry"], (Hx => {
          Hx.objectStore("telemetry").put(xx)
        }))
      }
      removeTelemetry(xx, Hx) {
        this.write(["telemetry"], (Ox => {
          Ox.objectStore("telemetry").delete([xx, Hx])
        }))
      }
      putDom(xx) {
        this.write(["dom"], (Hx => {
          Hx.objectStore("dom").put(xx)
        }))
      }
      queueDom(xx, Hx, Ox) {
        this.write(["recordings", "dom", "domTail"], (rx => {
          rx.objectStore("recordings").put(xx), rx.objectStore("dom").put(Hx), rx.objectStore("domTail").delete(tx(Hx.recordingId, Ox))
        }), (rx => {
          console.warn(`Session replay couldn't journal page recording chunk ${Hx.sequence}; a closing tab may lose it.`, rx), this.write(["recordings", "domTail"], (rx => {
            rx.objectStore("recordings").put(xx), rx.objectStore("domTail").delete(tx(Hx.recordingId, Ox))
          }))
        }))
      }
      putDomTail(xx) {
        this.tailRecordings.add(xx.recordingId), this.write(["domTail"], (Hx => {
          Hx.objectStore("domTail").put(xx)
        }))
      }
      removeDomTail(xx, Hx) {
        this.write(["domTail"], (Ox => {
          Ox.objectStore("domTail").delete(tx(xx, Hx))
        }))
      }
      removeDom(xx, Hx) {
        this.write(["dom"], (Ox => {
          Ox.objectStore("dom").delete([xx, Hx])
        }))
      }
      async listRecordings() {
        const xx = await this.open();
        return await hx(xx.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(xx) {
        const Hx = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
          Ox = Jx(xx.recordingId),
          rx = xx => hx(Hx.objectStore(xx).getAll(Ox)),
          [Kx, cx, tx, Sx, Dx, ox, ix] = await Promise.all([rx("videoHeaders"), rx("videoChunks"), rx("videoSequences"), rx("videoProgress"), rx("telemetry"), rx("dom"), rx("domTail")]);
        return {
          recording: xx,
          telemetry: Dx,
          dom: ox,
          domTails: ix,
          video: Kx.map((xx => {
            var Hx, Ox, rx;
            return {
              header: xx,
              sequence: null !== (Hx = null === (Ox = tx.find((Hx => Hx.segmentId === xx.segmentId))) || void 0 === Ox ? void 0 : Ox.sequence) && void 0 !== Hx ? Hx : null,
              progress: null !== (rx = Sx.find((Hx => Hx.segmentId === xx.segmentId))) && void 0 !== rx ? rx : null,
              chunks: cx.filter((Hx => Hx.segmentId === xx.segmentId))
            }
          }))
        }
      }
      async deleteRecording(xx) {
        const Hx = (await this.open()).transaction([...Kx], "readwrite");
        Hx.objectStore("recordings").delete(xx);
        for (const Ox of Kx.slice(1)) Hx.objectStore(Ox).delete(Jx(xx));
        await cx(Hx)
      }
      async forgetSent(xx, Hx) {
        const Ox = (await this.open()).transaction([...Kx], "readwrite"),
          {
            recordingId: rx
          } = xx;
        Ox.objectStore("recordings").put(xx);
        for (const Kx of Hx.videoSegmentIds) Ox.objectStore("videoHeaders").delete([rx, Kx]), Ox.objectStore("videoChunks").delete(tx(rx, Kx)), Ox.objectStore("videoSequences").delete([rx, Kx]), Ox.objectStore("videoProgress").delete([rx, Kx]);
        for (const Kx of Hx.telemetrySequences) Ox.objectStore("telemetry").delete([rx, Kx]);
        for (const Kx of Hx.domSequences) Ox.objectStore("dom").delete([rx, Kx]);
        for (const Kx of Hx.domTailChunks) Ox.objectStore("domTail").delete(tx(rx, Kx));
        await cx(Ox)
      }
      write(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx => {
          this.fail(xx)
        };
        if (this.failed) return;
        const rx = rx => {
          try {
            var Kx;
            const hx = rx.transaction(xx, "readwrite");
            Hx(hx), null === (Kx = hx.commit) || void 0 === Kx || Kx.call(hx), cx(hx).catch(Ox)
          } catch (hx) {
            Ox(hx)
          }
        };
        null === this.db ? this.open().then(rx, (xx => {
          this.fail(xx)
        })) : rx(this.db)
      }
      fail(xx) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", xx), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const xx = xx => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", xx)
        };
        try {
          const Hx = this.db.transaction(["domTail"], "readwrite");
          for (const xx of this.tailRecordings) Hx.objectStore("domTail").delete(Jx(xx));
          cx(Hx).catch(xx)
        } catch (Hx) {
          xx(Hx)
        }
      }
      open() {
        return this.opening ??= new Promise(((xx, Hx) => {
          const Ox = indexedDB.open(rx.m, 4);
          Ox.onupgradeneeded = xx => {
            const Hx = Ox.result;
            xx.oldVersion < 1 && (Hx.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), Hx.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), Hx.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), Hx.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), Hx.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), xx.oldVersion < 2 && Hx.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), xx.oldVersion < 3 && Hx.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), Hx.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            })
          };
          let Kx = !1;
          Ox.onblocked = () => {
            Kx = !0, Hx(new Error("An older tab holds the upload journal at an earlier version"))
          }, Ox.onsuccess = () => {
            Kx ? Ox.result.close() : (this.db = Ox.result, this.db.onversionchange = () => {
              var xx;
              this.dropTails(), null === (xx = this.db) || void 0 === xx || xx.close(), this.db = null, this.opening = null
            }, xx(Ox.result))
          }, Ox.onerror = () => {
            Hx(Ox.error)
          }
        })), this.opening
      }
    }
  },
  42192: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => tx,
      f: () => hx,
      h: () => Jx
    });
    var rx = Ox(42188);
    const Kx = new TextEncoder;

    function hx(xx, Hx) {
      return new Blob([Kx.encode(`${JSON.stringify(xx)}\n`), Hx], {
        type: "text/plain"
      })
    }
    class cx {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = xx, this.relay = Hx, this.nowMs = Ox, this.refused = !1, this.skipUntilMs = 0
      }
      async send(xx, Hx, Ox, Kx, cx) {
        if (this.goesDirect(Hx, Ox)) return null;
        const Jx = hx({
            token: this.token,
            contentType: Ox,
            target: xx
          }, Hx),
          tx = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Jx,
            signal: Kx
          };
        let Sx;
        try {
          const xx = Hx.byteLength <= rx.e ? await rx.h.fetch(this.relay.url, tx, Jx.size, Ox) : await fetch(this.relay.url, tx);
          if (!xx.ok) throw new Error(`HTTP ${xx.status}`);
          if (Sx = await xx.json(), "refused" !== Sx.outcome && ("forwarded" !== Sx.outcome || !Number.isInteger(Sx.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Sx)}`)
        } catch (Dx) {
          if (!0 === (null === cx || void 0 === cx ? void 0 : cx.aborted)) throw Dx;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Dx), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === Sx.outcome ? (console.info(`Session replay's part joiner refused to relay (${Sx.reason}); uploading straight to storage.`), this.refused = !0, null) : Sx.status
      }
      beacon(xx, Hx, Ox, rx) {
        if (this.goesDirect(Hx, Ox)) return null;
        const Kx = hx({
          token: this.token,
          contentType: Ox,
          target: xx
        }, Hx);
        return rx.sendUploadBeacon(this.relay.url, Kx, Kx.size)
      }
      goesDirect(xx, Hx) {
        return this.refused || this.nowMs() < this.skipUntilMs || xx.byteLength > this.relay.maxBytes || "video/mp4" === Hx
      }
    }

    function Jx(xx) {
      return void 0 === (null === xx || void 0 === xx ? void 0 : xx.relay) ? null : new cx(xx.token, xx.relay)
    }
    class tx {
      constructor() {
        this.relays = new Map
      }
      for (xx) {
        let Hx = this.relays.get(xx.recordingId);
        return void 0 === Hx && (Hx = Jx(xx.partJoiner), this.relays.set(xx.recordingId, Hx)), Hx
      }
    }
  },
  42215: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Ix,
      f: () => Xx,
      j: () => tx
    });
    var rx = Ox(42188),
      Kx = Ox(1379),
      hx = Ox(42196);
    const cx = 1024;

    function Jx(xx) {
      return 6e4 + Math.ceil(xx / 16384 * 1e3)
    }

    function tx(xx, Hx, Ox) {
      const Kx = new FormData;
      let hx = Hx.byteLength + cx;
      for (const [cx, Jx] of Object.entries(xx.fields)) Kx.append(cx, Jx), hx += (0, rx.k)(cx) + (0, rx.k)(Jx);
      return Kx.append("file", new Blob([Hx], {
        type: Ox
      })), {
        form: Kx,
        byteLength: hx
      }
    }

    function Sx(xx, Hx, Ox) {
      return new hx.e(`Segment ${xx} failed with ${Hx}${null===Ox?"":` (${Ox})`}`, Hx, Ox)
    }

    function Dx(xx) {
      if (xx < 200 || xx > 299) throw Sx("POST", xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function ox(xx, Hx) {
      if ((xx < 200 || xx > 299) && (!Hx || 412 !== xx)) throw Sx("PUT", xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function ix(xx) {
      var Hx, Ox;
      if (xx.ok) return null;
      let rx;
      try {
        rx = await xx.text()
      } catch (Kx) {
        return console.warn("Session replay couldn't read storage's error answer", Kx), null
      }
      return null !== (Hx = null === (Ox = /<Code>([^<]+)<\/Code>/.exec(rx)) || void 0 === Ox ? void 0 : Ox[1]) && void 0 !== Hx ? Hx : null
    }
    class Xx {
      constructor(xx) {
        var Hx;
        let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = xx, this.deadline = void 0, this.relay = void 0, this.deadline = Ox.deadline, this.relay = null !== (Hx = Ox.relay) && void 0 !== Hx ? Hx : null
      }
      requestPutUrl(xx) {
        return this.presign(xx)
      }
      requestPostTargets(xx) {
        return this.presign(xx)
      }
      async presign(xx) {
        const Hx = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(xx),
          signal: this.signal(6e4)
        });
        if (!Hx.ok) throw new hx.e(`Segment presign failed with ${Hx.status}`, Hx.status);
        return await Hx.json()
      }
      async put(xx, Hx, Ox, Kx) {
        const hx = await this.sendThroughRelay({
          method: "PUT",
          url: xx,
          ifNoneMatch: Kx
        }, Hx, Ox);
        if (null !== hx) return void ox(hx, Kx);
        const cx = {
            method: "PUT",
            headers: {
              "Content-Type": Ox,
              ...Kx ? {
                "If-None-Match": "*"
              } : {}
            },
            body: Hx,
            signal: this.signal(Jx(Hx.byteLength))
          },
          tx = Hx.byteLength <= rx.e ? await rx.h.fetch(xx, cx, Hx.byteLength, Ox) : await fetch(xx, cx);
        ox(tx.status, Kx, await ix(tx))
      }
      async post(xx, Hx, Ox) {
        const Kx = await this.sendThroughRelay({
          method: "POST",
          url: xx.url,
          fields: xx.fields
        }, Hx, Ox);
        if (null !== Kx) return void Dx(Kx);
        const {
          form: hx,
          byteLength: cx
        } = tx(xx, Hx, Ox), Sx = {
          method: "POST",
          body: hx,
          signal: this.signal(Jx(cx))
        }, ox = cx <= rx.e ? await rx.h.fetch(xx.url, Sx, cx, Ox) : await fetch(xx.url, Sx);
        Dx(ox.status, await ix(ox))
      }
      async sendThroughRelay(xx, Hx, Ox) {
        return null === this.relay ? null : await this.relay.send(xx, Hx, Ox, this.signal(Jx(Hx.byteLength)), this.deadline)
      }
      signal(xx) {
        const Hx = (0, Kx.s)(xx);
        return void 0 === this.deadline ? Hx : (0, Kx.k)([this.deadline, Hx])
      }
    }
    class Ix {
      async requestPutUrl(xx) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(xx) {
        return {
          targets: Array.from({
            length: xx.parts.count
          }, (() => ({
            url: "",
            fields: {}
          }))),
          expiresInSecs: 900
        }
      }
      put() {
        return Promise.resolve()
      }
      post() {
        return Promise.resolve()
      }
    }
  },
  42175: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    var rx = Ox(38213),
      Kx = Ox.n(rx);

    function hx() {
      return Kx()('(()=>{var xx={9:(xx,Hx,Ox)=>{function rx(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Kx(xx){return xx instanceof Uint8Array&&(!rx()||!Buffer.isBuffer(xx))}function hx(xx){return xx instanceof ArrayBuffer}function cx(xx){return!!rx()&&Buffer.isBuffer(xx)}var Jx=Ox(11).b,tx=Ox(13).e,Sx="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";Hx.b=function(xx){if(!Kx(xx)&&!hx(xx)&&!cx(xx))throw new TypeError(Sx);var Hx=!1,Ox=!1;Kx(xx)?Hx=!0:hx(xx)&&(Ox=!0,xx=new Uint8Array(xx));var rx,Jx,Dx,ox=new tx(xx),ix=ox.maxCompressedLength();if(Hx?(rx=new Uint8Array(ix),Dx=ox.compressToBuffer(rx)):Ox?(rx=new ArrayBuffer(ix),Jx=new Uint8Array(rx),Dx=ox.compressToBuffer(Jx)):(rx=Buffer.alloc(ix),Dx=ox.compressToBuffer(rx)),!rx.slice){var Xx=new Uint8Array(Array.prototype.slice.call(rx,0,Dx));if(Hx)return Xx;if(Ox)return Xx.buffer;throw new Error("Not implemented")}return rx.slice(0,Dx)}},13:(xx,Hx)=>{var Ox=new Array(15);function rx(xx,Hx){return 506832829*xx>>>Hx}function Kx(xx,Hx){return xx[Hx]+(xx[Hx+1]<<8)+(xx[Hx+2]<<16)+(xx[Hx+3]<<24)}function hx(xx,Hx,Ox){return xx[Hx]===xx[Ox]&&xx[Hx+1]===xx[Ox+1]&&xx[Hx+2]===xx[Ox+2]&&xx[Hx+3]===xx[Ox+3]}function cx(xx,Hx,Ox,rx,Kx){return Ox<=60?(rx[Kx]=Ox-1<<2,Kx+=1):Ox<256?(rx[Kx]=240,rx[Kx+1]=Ox-1,Kx+=2):(rx[Kx]=244,rx[Kx+1]=Ox-1&255,rx[Kx+2]=Ox-1>>>8,Kx+=3),function(xx,Hx,Ox,rx,Kx){var hx;for(hx=0;hx<Kx;hx++)Ox[rx+hx]=xx[Hx+hx]}(xx,Hx,rx,Kx,Ox),Kx+Ox}function Jx(xx,Hx,Ox,rx){return rx<12&&Ox<2048?(xx[Hx]=1+(rx-4<<2)+(Ox>>>8<<5),xx[Hx+1]=255&Ox,Hx+2):(xx[Hx]=2+(rx-1<<2),xx[Hx+1]=255&Ox,xx[Hx+2]=Ox>>>8,Hx+3)}function tx(xx,Hx,Ox,rx){for(;rx>=68;)Hx=Jx(xx,Hx,Ox,64),rx-=64;return rx>64&&(Hx=Jx(xx,Hx,Ox,60),rx-=60),Jx(xx,Hx,Ox,rx)}function Sx(xx,Hx,Jx,Sx,Dx){for(var ox=1;1<<ox<=Jx&&ox<=14;)ox+=1;var ix=32-(ox-=1);"undefined"===typeof Ox[ox]&&(Ox[ox]=new Uint16Array(1<<ox));var Xx,Ix=Ox[ox];for(Xx=0;Xx<Ix.length;Xx++)Ix[Xx]=0;var jx,Nx,Ax,fx,Tx,ax,Px,zx,Wx,Yx,Fx=Hx+Jx,ux=Hx,dx=Hx,Gx=!0;if(Jx>=15)for(jx=Fx-15,Ax=rx(Kx(xx,Hx+=1),ix);Gx;){ax=32,fx=Hx;do{if(Nx=Ax,Px=ax>>>5,ax+=1,fx=(Hx=fx)+Px,Hx>jx){Gx=!1;break}Ax=rx(Kx(xx,fx),ix),Tx=ux+Ix[Nx],Ix[Nx]=Hx-ux}while(!hx(xx,Hx,Tx));if(!Gx)break;Dx=cx(xx,dx,Hx-dx,Sx,Dx);do{for(zx=Hx,Wx=4;Hx+Wx<Fx&&xx[Hx+Wx]===xx[Tx+Wx];)Wx+=1;if(Hx+=Wx,Dx=tx(Sx,Dx,zx-Tx,Wx),dx=Hx,Hx>=jx){Gx=!1;break}Ix[rx(Kx(xx,Hx-1),ix)]=Hx-1-ux,Tx=ux+Ix[Yx=rx(Kx(xx,Hx),ix)],Ix[Yx]=Hx-ux}while(hx(xx,Hx,Tx));if(!Gx)break;Ax=rx(Kx(xx,Hx+=1),ix)}return dx<Fx&&(Dx=cx(xx,dx,Fx-dx,Sx,Dx)),Dx}function Dx(xx){this.array=xx}Dx.prototype.maxCompressedLength=function(){var xx=this.array.length;return 32+xx+Math.floor(xx/6)},Dx.prototype.compressToBuffer=function(xx){var Hx,Ox=this.array,rx=Ox.length,Kx=0,hx=0;for(hx=function(xx,Hx,Ox){do{Hx[Ox]=127&xx,(xx>>>=7)>0&&(Hx[Ox]+=128),Ox+=1}while(xx>0);return Ox}(rx,xx,hx);Kx<rx;)hx=Sx(Ox,Kx,Hx=Math.min(rx-Kx,65536),xx,hx),Kx+=Hx;return hx},Hx.e=Dx},11:(xx,Hx)=>{var Ox=[0,255,65535,16777215,4294967295];function rx(xx,Hx,Ox,rx,Kx){var hx;for(hx=0;hx<Kx;hx++)Ox[rx+hx]=xx[Hx+hx]}function Kx(xx,Hx,Ox,rx){var Kx;for(Kx=0;Kx<rx;Kx++)xx[Hx+Kx]=xx[Hx-Ox+Kx]}function hx(xx){this.array=xx,this.pos=0}hx.prototype.readUncompressedLength=function(){for(var xx,Hx,Ox=0,rx=0;rx<32&&this.pos<this.array.length;){if(xx=this.array[this.pos],this.pos+=1,(Hx=127&xx)<<rx>>>rx!==Hx)return-1;if(Ox|=Hx<<rx,xx<128)return Ox;rx+=7}return-1},hx.prototype.uncompressToBuffer=function(xx){for(var Hx,hx,cx,Jx,tx=this.array,Sx=tx.length,Dx=this.pos,ox=0;Dx<tx.length;)if(Hx=tx[Dx],Dx+=1,0===(3&Hx)){if((hx=1+(Hx>>>2))>60){if(Dx+3>=Sx)return!1;cx=hx-60,hx=1+((hx=tx[Dx]+(tx[Dx+1]<<8)+(tx[Dx+2]<<16)+(tx[Dx+3]<<24))&Ox[cx]),Dx+=cx}if(Dx+hx>Sx)return!1;rx(tx,Dx,xx,ox,hx),Dx+=hx,ox+=hx}else{switch(3&Hx){case 1:hx=4+(Hx>>>2&7),Jx=tx[Dx]+(Hx>>>5<<8),Dx+=1;break;case 2:if(Dx+1>=Sx)return!1;hx=1+(Hx>>>2),Jx=tx[Dx]+(tx[Dx+1]<<8),Dx+=2;break;case 3:if(Dx+3>=Sx)return!1;hx=1+(Hx>>>2),Jx=tx[Dx]+(tx[Dx+1]<<8)+(tx[Dx+2]<<16)+(tx[Dx+3]<<24),Dx+=4}if(0===Jx||Jx>ox)return!1;Kx(xx,ox,Jx,hx),ox+=hx}return!0},Hx.b=hx}},Hx={};var Ox=function Ox(rx){var Kx=Hx[rx];if(void 0!==Kx)return Kx.exports;var hx=Hx[rx]={exports:{}};return xx[rx](hx,hx.exports,Ox),hx.exports}(9);function rx(xx){const Hx=(new TextEncoder).encode(xx);return{bytes:(0,Ox.b)(Hx),inflatedBytes:Hx.byteLength}}const Kx=self;self.onmessage=xx=>{const{id:Hx,text:Ox}=xx.data,hx={id:Hx,...rx(Ox)};Kx.postMessage(hx,[hx.bytes.buffer])}})();', "Worker", void 0, Ox.p + "replayDomChunk.worker.dfac3ecf.worker.js")
    }
    class cx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = xx, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(xx) {
        return new Promise(((Hx, Ox) => {
          var rx;
          const Kx = null !== (rx = this.worker) && void 0 !== rx ? rx : this.start();
          if (null === Kx) return void Ox(this.failure);
          const hx = this.nextId++;
          this.waiting.set(hx, {
            resolve: Hx,
            reject: Ox
          });
          const cx = {
            id: hx,
            text: xx
          };
          Kx.postMessage(cx), this.watchdog ??= this.startWatchdog()
        }))
      }
      forgetWaiting() {
        this.waiting.clear(), this.stopWatchdog()
      }
      close() {
        this.fail(new Error("page recording packer closed"))
      }
      start() {
        if (null !== this.failure) return null;
        try {
          this.worker = new hx
        } catch (xx) {
          return this.broke(`didn't start: ${String(xx)}`), null
        }
        return this.worker.onmessage = xx => {
          const {
            id: Hx,
            bytes: Ox,
            inflatedBytes: rx
          } = xx.data, Kx = this.waiting.get(Hx);
          this.waiting.delete(Hx), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Kx || void 0 === Kx || Kx.resolve({
            bytes: Ox,
            inflatedBytes: rx
          })
        }, this.worker.onerror = xx => {
          this.broke(xx.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const xx = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - xx > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(xx) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${xx}`), this.fail(new Error(`page recording worker failed: ${xx}`))
      }
      fail(xx) {
        var Hx;
        this.failure ??= xx, this.stopWatchdog(), null === (Hx = this.worker) || void 0 === Hx || Hx.terminate(), this.worker = null;
        for (const {
            reject: Ox
          }
          of this.waiting.values()) Ox(xx);
        this.waiting.clear()
      }
    }
  },
  42158: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    var rx = Ox(42166);

    function Kx(xx) {
      const Hx = (new TextEncoder).encode(xx);
      return {
        bytes: (0, rx.b)(Hx),
        inflatedBytes: Hx.byteLength
      }
    }
  },
  42198: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx
    });
    const rx = 20;
    let Kx = Date.now() - performance.now();

    function hx() {
      const xx = performance.now(),
        Hx = Date.now();
      return Math.abs(Hx - (xx + Kx)) > rx && (Kx = Hx - xx), xx + Kx
    }
  },
  42177: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(42186),
      Kx = Ox(1373);

    function hx() {
      return {
        segmentUploadUrl: `${Kx.clientSideServerUrls.indexUrl}${rx.j}`,
        manifestUrl: `${Kx.clientSideServerUrls.indexUrl}${rx.e}`
      }
    }
  },
  42188: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx,
      h: () => hx,
      k: () => Kx
    });
    const rx = 32768;

    function Kx(xx) {
      return (new TextEncoder).encode(xx).byteLength
    }
    const hx = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(xx, Hx, Ox, rx) {
        if (this.inFlightBytes + Ox > 49152) return await fetch(xx, Hx);
        this.inFlightBytes += Ox, this.countLabel(rx, 1);
        const Kx = () => {
          this.inFlightBytes -= Ox, this.countLabel(rx, -1)
        };
        let hx;
        try {
          hx = await fetch(xx, {
            ...Hx,
            keepalive: !0
          })
        } catch (Jx) {
          var cx;
          if (Kx(), null !== (cx = Hx.signal) && void 0 !== cx && cx.aborted) throw Jx;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Jx), await fetch(xx, Hx)
        }
        return Kx(), hx
      }
      isInFlight(xx) {
        var Hx;
        return (null !== (Hx = this.inFlightLabels.get(xx)) && void 0 !== Hx ? Hx : 0) > 0
      }
      sendBeacon(xx, Hx) {
        const Ox = Kx(Hx);
        return !(this.inFlightBytes + Ox > 57344) && this.beaconSent(navigator.sendBeacon(xx, new Blob([Hx], {
          type: "text/plain"
        })), Ox)
      }
      sendUploadBeacon(xx, Hx, Ox) {
        return !(this.inFlightBytes + Ox > 40960) && this.beaconSent(navigator.sendBeacon(xx, Hx), Ox)
      }
      countLabel(xx, Hx) {
        var Ox;
        void 0 !== xx && this.inFlightLabels.set(xx, (null !== (Ox = this.inFlightLabels.get(xx)) && void 0 !== Ox ? Ox : 0) + Hx)
      }
      beaconSent(xx, Hx) {
        return xx && (this.inFlightBytes += Hx, setTimeout((() => {
          this.inFlightBytes -= Hx
        }), 1e4)), xx
      }
    }
  },
  42202: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    var rx = Ox(42188),
      Kx = Ox(1379);
    const hx = 6e4;
    async function cx(xx, Hx) {
      const Ox = JSON.stringify(Hx);
      try {
        const Hx = await rx.h.fetch(xx, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: Ox,
          signal: (0, Kx.s)(hx)
        }, (0, rx.k)(Ox));
        return await async function(xx) {
          if (!xx.ok) return 413 === xx.status ? "refused" : "retryLater";
          const Hx = await xx.json();
          return "rejected" in Hx ? (console.warn(`Session replay manifest refused: ${Hx.reason}`), Hx.retryable ? "retryLater" : "refused") : "uploaded"
        }(Hx)
      } catch (cx) {
        return console.warn("Session replay manifest upload failed.", cx), "retryLater"
      }
    }
  },
  42208: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      e: () => tx
    });
    var rx = Ox(42188);
    const Kx = 16384,
      hx = 100,
      cx = (0, rx.k)(',"domSegments":[]');

    function Jx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx;
      const {
        domSegments: Jx,
        ...tx
      } = xx.manifest, Sx = () => ({
        ...xx,
        manifest: {
          ...tx,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Dx = (0, rx.k)(JSON.stringify(Sx())), ox = [];
      let ix = {
          request: Sx(),
          items: []
        },
        Xx = Dx;
      const Ix = (xx, Hx) => {
          var Ox;
          return "domSegments" === Hx ? null !== (Ox = xx.manifest.domSegments) && void 0 !== Ox ? Ox : [] : "creatorGrants" === Hx ? xx.creatorGrants : xx.manifest[Hx]
        },
        jx = (xx, Hx, Ox) => Ox + (xx.length > 0 ? 1 : "domSegments" === Hx.list ? cx : 0);
      for (const Kx of Hx) {
        const xx = (0, rx.k)(JSON.stringify(Kx.value));
        let Hx = Ix(ix.request, Kx.list);
        ix.items.length > 0 && (Xx + jx(Hx, Kx, xx) > Ox || Hx.length >= hx) && (ox.push(ix), ix = {
          request: Sx(),
          items: []
        }, Xx = Dx, Hx = Ix(ix.request, Kx.list)), Xx += jx(Hx, Kx, xx), "domSegments" === Kx.list && (ix.request.manifest.domSegments = Hx), Hx.push(Kx.value), ix.items.push(Kx)
      }
      return ox.push(ix), ox
    }

    function tx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx;
      return Jx(xx, function(xx) {
        var Hx;
        return [...xx.creatorGrants.map((xx => ({
          list: "creatorGrants",
          value: xx
        }))), ...xx.manifest.games.map((xx => ({
          list: "games",
          value: xx
        }))), ...xx.manifest.videoSegments.map((xx => ({
          list: "videoSegments",
          value: xx
        }))), ...xx.manifest.telemetrySegments.map((xx => ({
          list: "telemetrySegments",
          value: xx
        }))), ...(null !== (Hx = xx.manifest.domSegments) && void 0 !== Hx ? Hx : []).map((xx => ({
          list: "domSegments",
          value: xx
        })))]
      }(xx), Hx).map((xx => {
        let {
          request: Hx
        } = xx;
        return Hx
      }))
    }
  },
  42196: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx
    });
    class rx extends Error {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(xx), this.status = Hx, this.storageCode = Ox
      }
    }
  },
  42186: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      e: () => Kx,
      i: () => hx,
      j: () => rx,
      k: () => cx
    });
    const rx = "/index/replay/segment-upload-url",
      Kx = "/index/replay/manifest";
    const hx = 65536;

    function cx(xx) {
      return {
        count: Math.ceil(xx.segmentDurationMs / xx.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * xx.bitrate / 8 * (xx.partDurationMs / 1e3)) + 32768
      }
    }
    const Jx = 432e5
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);