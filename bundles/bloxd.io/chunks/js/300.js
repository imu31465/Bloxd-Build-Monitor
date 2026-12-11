export const id = 300;
export const ids = [300];
export const modules = {
  41123: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => cx
    });
    var Kx = Hx(6683);
    const rx = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function vx(xx) {
      return new Promise(((Ex, Hx) => {
        xx.onsuccess = () => {
          Ex(xx.result)
        }, xx.onerror = () => {
          Hx(xx.error)
        }
      }))
    }

    function Bx(xx) {
      return new Promise(((Ex, Hx) => {
        xx.oncomplete = () => {
          Ex()
        }, xx.onerror = () => {
          Hx(xx.error)
        }, xx.onabort = () => {
          var Ex;
          Hx(null !== (Ex = xx.error) && void 0 !== Ex ? Ex : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function ox(xx) {
      return IDBKeyRange.bound([xx], [xx, []])
    }

    function fx(xx, Ex) {
      return IDBKeyRange.bound([xx, Ex], [xx, Ex, []])
    }
    class cx {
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
        this.write(["recordings"], (Ex => {
          Ex.objectStore("recordings").put(xx)
        }))
      }
      putVideoSequence(xx, Ex, Hx) {
        this.write(["recordings", "videoSequences"], (Kx => {
          Kx.objectStore("recordings").put(xx), Kx.objectStore("videoSequences").put({
            recordingId: xx.recordingId,
            segmentId: Ex,
            sequence: Hx
          })
        }))
      }
      appendVideo(xx, Ex) {
        this.write(["videoHeaders", "videoChunks"], (Hx => {
          Hx.objectStore("videoHeaders").put(xx);
          const Kx = Hx.objectStore("videoChunks");
          for (const xx of Ex) Kx.put(xx)
        }))
      }
      putVideoProgress(xx, Ex) {
        this.write(["videoProgress", "videoChunks"], (Hx => {
          if (Hx.objectStore("videoProgress").put(xx), Ex > 0) {
            const {
              recordingId: Kx,
              segmentId: rx
            } = xx;
            Hx.objectStore("videoChunks").delete(IDBKeyRange.bound([Kx, rx, 0], [Kx, rx, Ex], !1, !0))
          }
        }))
      }
      removeVideoChunks(xx, Ex) {
        this.write(["videoChunks"], (Hx => {
          Hx.objectStore("videoChunks").delete(fx(xx, Ex))
        }))
      }
      removeVideo(xx, Ex) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Hx => {
          Hx.objectStore("videoHeaders").delete([xx, Ex]), Hx.objectStore("videoChunks").delete(fx(xx, Ex)), Hx.objectStore("videoSequences").delete([xx, Ex]), Hx.objectStore("videoProgress").delete([xx, Ex])
        }))
      }
      putTelemetry(xx) {
        this.write(["telemetry"], (Ex => {
          Ex.objectStore("telemetry").put(xx)
        }))
      }
      removeTelemetry(xx, Ex) {
        this.write(["telemetry"], (Hx => {
          Hx.objectStore("telemetry").delete([xx, Ex])
        }))
      }
      putDom(xx) {
        this.write(["dom"], (Ex => {
          Ex.objectStore("dom").put(xx)
        }))
      }
      queueDom(xx, Ex, Hx) {
        this.write(["recordings", "dom", "domTail"], (Kx => {
          Kx.objectStore("recordings").put(xx), Kx.objectStore("dom").put(Ex), Kx.objectStore("domTail").delete(fx(Ex.recordingId, Hx))
        }), (Kx => {
          console.warn(`Session replay couldn't journal page recording chunk ${Ex.sequence}; a closing tab may lose it.`, Kx), this.write(["recordings", "domTail"], (Kx => {
            Kx.objectStore("recordings").put(xx), Kx.objectStore("domTail").delete(fx(Ex.recordingId, Hx))
          }))
        }))
      }
      putDomTail(xx) {
        this.tailRecordings.add(xx.recordingId), this.write(["domTail"], (Ex => {
          Ex.objectStore("domTail").put(xx)
        }))
      }
      removeDomTail(xx, Ex) {
        this.write(["domTail"], (Hx => {
          Hx.objectStore("domTail").delete(fx(xx, Ex))
        }))
      }
      removeDom(xx, Ex) {
        this.write(["dom"], (Hx => {
          Hx.objectStore("dom").delete([xx, Ex])
        }))
      }
      putTimeline(xx) {
        this.write(["timeline"], (Ex => {
          Ex.objectStore("timeline").put(xx)
        }))
      }
      removeTimeline(xx, Ex) {
        0 !== Ex.length && this.write(["timeline"], (Hx => {
          const Kx = Hx.objectStore("timeline");
          for (const rx of Ex) Kx.delete([xx, rx])
        }))
      }
      async listRecordings() {
        const xx = await this.open();
        return await vx(xx.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(xx) {
        const Ex = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          Hx = ox(xx.recordingId),
          Kx = xx => vx(Ex.objectStore(xx).getAll(Hx)),
          [rx, Bx, fx, cx, Tx, px, hx, Px] = await Promise.all([Kx("videoHeaders"), Kx("videoChunks"), Kx("videoSequences"), Kx("videoProgress"), Kx("telemetry"), Kx("dom"), Kx("domTail"), Kx("timeline")]);
        return {
          recording: xx,
          telemetry: Tx,
          dom: px,
          domTails: hx,
          timeline: Px,
          video: rx.map((xx => {
            var Ex, Hx, Kx;
            return {
              header: xx,
              sequence: null !== (Ex = null === (Hx = fx.find((Ex => Ex.segmentId === xx.segmentId))) || void 0 === Hx ? void 0 : Hx.sequence) && void 0 !== Ex ? Ex : null,
              progress: null !== (Kx = cx.find((Ex => Ex.segmentId === xx.segmentId))) && void 0 !== Kx ? Kx : null,
              chunks: Bx.filter((Ex => Ex.segmentId === xx.segmentId))
            }
          }))
        }
      }
      async deleteRecording(xx) {
        const Ex = (await this.open()).transaction([...rx], "readwrite");
        Ex.objectStore("recordings").delete(xx);
        for (const Hx of rx.slice(1)) Ex.objectStore(Hx).delete(ox(xx));
        await Bx(Ex)
      }
      async forgetSent(xx, Ex) {
        const Hx = (await this.open()).transaction([...rx], "readwrite"),
          {
            recordingId: Kx
          } = xx;
        Hx.objectStore("recordings").put(xx);
        for (const rx of Ex.videoSegmentIds) Hx.objectStore("videoHeaders").delete([Kx, rx]), Hx.objectStore("videoChunks").delete(fx(Kx, rx)), Hx.objectStore("videoSequences").delete([Kx, rx]), Hx.objectStore("videoProgress").delete([Kx, rx]);
        for (const rx of Ex.telemetrySequences) Hx.objectStore("telemetry").delete([Kx, rx]);
        for (const rx of Ex.domSequences) Hx.objectStore("dom").delete([Kx, rx]);
        for (const rx of Ex.domTailChunks) Hx.objectStore("domTail").delete(fx(Kx, rx));
        for (const rx of Ex.timelineUuids) Hx.objectStore("timeline").delete([Kx, rx]);
        await Bx(Hx)
      }
      write(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx => {
          this.fail(xx)
        };
        if (this.failed) return;
        const Kx = Kx => {
          try {
            var rx;
            const vx = Kx.transaction(xx, "readwrite");
            Ex(vx), null === (rx = vx.commit) || void 0 === rx || rx.call(vx), Bx(vx).catch(Hx)
          } catch (vx) {
            Hx(vx)
          }
        };
        null === this.db ? this.open().then(Kx, (xx => {
          this.fail(xx)
        })) : Kx(this.db)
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
          const Ex = this.db.transaction(["domTail"], "readwrite");
          for (const xx of this.tailRecordings) Ex.objectStore("domTail").delete(ox(xx));
          Bx(Ex).catch(xx)
        } catch (Ex) {
          xx(Ex)
        }
      }
      open() {
        return this.opening ??= new Promise(((xx, Ex) => {
          const Hx = indexedDB.open(Kx.l, 5);
          Hx.onupgradeneeded = xx => {
            const Ex = Hx.result;
            xx.oldVersion < 1 && (Ex.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), Ex.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), Ex.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), Ex.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), Ex.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), xx.oldVersion < 2 && Ex.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), xx.oldVersion < 3 && Ex.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), xx.oldVersion < 4 && Ex.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), Ex.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let rx = !1;
          Hx.onblocked = () => {
            rx = !0, Ex(new Error("An older tab holds the upload journal at an earlier version"))
          }, Hx.onsuccess = () => {
            rx ? Hx.result.close() : (this.db = Hx.result, this.db.onversionchange = () => {
              var xx;
              this.dropTails(), null === (xx = this.db) || void 0 === xx || xx.close(), this.db = null, this.opening = null
            }, xx(Hx.result))
          }, Hx.onerror = () => {
            Ex(Hx.error)
          }
        })), this.opening
      }
    }
  },
  41075: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx,
      g: () => vx,
      k: () => ox
    });
    var Kx = Hx(41054);
    const rx = new TextEncoder;

    function vx(xx, Ex) {
      return new Blob([rx.encode(`${JSON.stringify(xx)}\n`), Ex], {
        type: "text/plain"
      })
    }
    class Bx {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = xx, this.relay = Ex, this.nowMs = Hx, this.refused = !1, this.skipUntilMs = 0
      }
      async send(xx, Ex, Hx, rx, Bx) {
        if (this.goesDirect(Ex, Hx)) return null;
        const ox = vx({
            token: this.token,
            contentType: Hx,
            target: xx
          }, Ex),
          fx = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: ox,
            signal: rx
          };
        let cx;
        try {
          const xx = Ex.byteLength <= Kx.e ? await Kx.i.fetch(this.relay.url, fx, ox.size, Hx) : await fetch(this.relay.url, fx);
          if (!xx.ok) throw new Error(`HTTP ${xx.status}`);
          if (cx = await xx.json(), "refused" !== cx.outcome && ("forwarded" !== cx.outcome || !Number.isInteger(cx.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(cx)}`)
        } catch (Tx) {
          if (!0 === (null === Bx || void 0 === Bx ? void 0 : Bx.aborted)) throw Tx;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Tx), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === cx.outcome ? (console.info(`Session replay's part joiner refused to relay (${cx.reason}); uploading straight to storage.`), this.refused = !0, null) : cx.status
      }
      beacon(xx, Ex, Hx, Kx) {
        if (this.goesDirect(Ex, Hx)) return null;
        const rx = vx({
          token: this.token,
          contentType: Hx,
          target: xx
        }, Ex);
        return Kx.sendUploadBeacon(this.relay.url, rx, rx.size)
      }
      goesDirect(xx, Ex) {
        return this.refused || this.nowMs() < this.skipUntilMs || xx.byteLength > this.relay.maxBytes || "video/mp4" === Ex
      }
    }

    function ox(xx) {
      return void 0 === (null === xx || void 0 === xx ? void 0 : xx.relay) ? null : new Bx(xx.token, xx.relay)
    }
    class fx {
      constructor() {
        this.relays = new Map
      }
      for (xx) {
        let Ex = this.relays.get(xx.recordingId);
        return void 0 === Ex && (Ex = ox(xx.partJoiner), this.relays.set(xx.recordingId, Ex)), Ex
      }
    }
  },
  41091: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Zx,
      g: () => Px,
      j: () => fx
    });
    var Kx = Hx(41054),
      rx = Hx(1415),
      vx = Hx(41082);
    const Bx = 1024;

    function ox(xx) {
      return 6e4 + Math.ceil(xx / 16384 * 1e3)
    }

    function fx(xx, Ex, Hx) {
      const rx = new FormData;
      let vx = Ex.byteLength + Bx;
      for (const [Bx, ox] of Object.entries(xx.fields)) rx.append(Bx, ox), vx += (0, Kx.l)(Bx) + (0, Kx.l)(ox);
      return rx.append("file", new Blob([Ex], {
        type: Hx
      })), {
        form: rx,
        byteLength: vx
      }
    }

    function cx(xx, Ex, Hx) {
      return new vx.b(`Segment ${xx} failed with ${Ex}${null===Hx?"":` (${Hx})`}`, Ex, Hx)
    }

    function Tx(xx) {
      if (xx < 200 || xx > 299) throw cx("POST", xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function px(xx, Ex) {
      if ((xx < 200 || xx > 299) && (!Ex || 412 !== xx)) throw cx("PUT", xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function hx(xx) {
      var Ex, Hx;
      if (xx.ok) return null;
      let Kx;
      try {
        Kx = await xx.text()
      } catch (rx) {
        return console.warn("Session replay couldn't read storage's error answer", rx), null
      }
      return null !== (Ex = null === (Hx = /<Code>([^<]+)<\/Code>/.exec(Kx)) || void 0 === Hx ? void 0 : Hx[1]) && void 0 !== Ex ? Ex : null
    }
    class Px {
      constructor(xx) {
        var Ex;
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = xx, this.deadline = void 0, this.relay = void 0, this.deadline = Hx.deadline, this.relay = null !== (Ex = Hx.relay) && void 0 !== Ex ? Ex : null
      }
      requestPutUrl(xx) {
        return this.presign(xx)
      }
      requestPostTargets(xx) {
        return this.presign(xx)
      }
      async presign(xx) {
        const Ex = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(xx),
          signal: this.signal(6e4)
        });
        if (!Ex.ok) throw new vx.b(`Segment presign failed with ${Ex.status}`, Ex.status);
        return await Ex.json()
      }
      async put(xx, Ex, Hx, rx) {
        const vx = await this.sendThroughRelay({
          method: "PUT",
          url: xx,
          ifNoneMatch: rx
        }, Ex, Hx);
        if (null !== vx) return void px(vx, rx);
        const Bx = {
            method: "PUT",
            headers: {
              "Content-Type": Hx,
              ...rx ? {
                "If-None-Match": "*"
              } : {}
            },
            body: Ex,
            signal: this.signal(ox(Ex.byteLength))
          },
          fx = Ex.byteLength <= Kx.e ? await Kx.i.fetch(xx, Bx, Ex.byteLength, Hx) : await fetch(xx, Bx);
        px(fx.status, rx, await hx(fx))
      }
      async post(xx, Ex, Hx) {
        const rx = await this.sendThroughRelay({
          method: "POST",
          url: xx.url,
          fields: xx.fields
        }, Ex, Hx);
        if (null !== rx) return void Tx(rx);
        const {
          form: vx,
          byteLength: Bx
        } = fx(xx, Ex, Hx), cx = {
          method: "POST",
          body: vx,
          signal: this.signal(ox(Bx))
        }, px = Bx <= Kx.e ? await Kx.i.fetch(xx.url, cx, Bx, Hx) : await fetch(xx.url, cx);
        Tx(px.status, await hx(px))
      }
      async sendThroughRelay(xx, Ex, Hx) {
        return null === this.relay ? null : await this.relay.send(xx, Ex, Hx, this.signal(ox(Ex.byteLength)), this.deadline)
      }
      signal(xx) {
        const Ex = (0, rx.z)(xx);
        return void 0 === this.deadline ? Ex : (0, rx.n)([this.deadline, Ex])
      }
    }
    class Zx {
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
  41028: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx
    });
    var Kx = Hx(39733),
      rx = Hx.n(Kx);

    function vx() {
      return rx()('(()=>{var xx={5:(xx,Ex,Hx)=>{function Kx(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function rx(xx){return xx instanceof Uint8Array&&(!Kx()||!Buffer.isBuffer(xx))}function vx(xx){return xx instanceof ArrayBuffer}function Bx(xx){return!!Kx()&&Buffer.isBuffer(xx)}var ox=Hx(8).d,fx=Hx(17).b,cx="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";Ex.c=function(xx){if(!rx(xx)&&!vx(xx)&&!Bx(xx))throw new TypeError(cx);var Ex=!1,Hx=!1;rx(xx)?Ex=!0:vx(xx)&&(Hx=!0,xx=new Uint8Array(xx));var Kx,ox,Tx,px=new fx(xx),hx=px.maxCompressedLength();if(Ex?(Kx=new Uint8Array(hx),Tx=px.compressToBuffer(Kx)):Hx?(Kx=new ArrayBuffer(hx),ox=new Uint8Array(Kx),Tx=px.compressToBuffer(ox)):(Kx=Buffer.alloc(hx),Tx=px.compressToBuffer(Kx)),!Kx.slice){var Px=new Uint8Array(Array.prototype.slice.call(Kx,0,Tx));if(Ex)return Px;if(Hx)return Px.buffer;throw new Error("Not implemented")}return Kx.slice(0,Tx)}},17:(xx,Ex)=>{var Hx=new Array(15);function Kx(xx,Ex){return 506832829*xx>>>Ex}function rx(xx,Ex){return xx[Ex]+(xx[Ex+1]<<8)+(xx[Ex+2]<<16)+(xx[Ex+3]<<24)}function vx(xx,Ex,Hx){return xx[Ex]===xx[Hx]&&xx[Ex+1]===xx[Hx+1]&&xx[Ex+2]===xx[Hx+2]&&xx[Ex+3]===xx[Hx+3]}function Bx(xx,Ex,Hx,Kx,rx){return Hx<=60?(Kx[rx]=Hx-1<<2,rx+=1):Hx<256?(Kx[rx]=240,Kx[rx+1]=Hx-1,rx+=2):(Kx[rx]=244,Kx[rx+1]=Hx-1&255,Kx[rx+2]=Hx-1>>>8,rx+=3),function(xx,Ex,Hx,Kx,rx){var vx;for(vx=0;vx<rx;vx++)Hx[Kx+vx]=xx[Ex+vx]}(xx,Ex,Kx,rx,Hx),rx+Hx}function ox(xx,Ex,Hx,Kx){return Kx<12&&Hx<2048?(xx[Ex]=1+(Kx-4<<2)+(Hx>>>8<<5),xx[Ex+1]=255&Hx,Ex+2):(xx[Ex]=2+(Kx-1<<2),xx[Ex+1]=255&Hx,xx[Ex+2]=Hx>>>8,Ex+3)}function fx(xx,Ex,Hx,Kx){for(;Kx>=68;)Ex=ox(xx,Ex,Hx,64),Kx-=64;return Kx>64&&(Ex=ox(xx,Ex,Hx,60),Kx-=60),ox(xx,Ex,Hx,Kx)}function cx(xx,Ex,ox,cx,Tx){for(var px=1;1<<px<=ox&&px<=14;)px+=1;var hx=32-(px-=1);"undefined"===typeof Hx[px]&&(Hx[px]=new Uint16Array(1<<px));var Px,Zx=Hx[px];for(Px=0;Px<Zx.length;Px++)Zx[Px]=0;var jx,Yx,Sx,dx,Gx,ux,ax,Rx,tx,Ax,bx=Ex+ox,Qx=Ex,nx=Ex,wx=!0;if(ox>=15)for(jx=bx-15,Sx=Kx(rx(xx,Ex+=1),hx);wx;){ux=32,dx=Ex;do{if(Yx=Sx,ax=ux>>>5,ux+=1,dx=(Ex=dx)+ax,Ex>jx){wx=!1;break}Sx=Kx(rx(xx,dx),hx),Gx=Qx+Zx[Yx],Zx[Yx]=Ex-Qx}while(!vx(xx,Ex,Gx));if(!wx)break;Tx=Bx(xx,nx,Ex-nx,cx,Tx);do{for(Rx=Ex,tx=4;Ex+tx<bx&&xx[Ex+tx]===xx[Gx+tx];)tx+=1;if(Ex+=tx,Tx=fx(cx,Tx,Rx-Gx,tx),nx=Ex,Ex>=jx){wx=!1;break}Zx[Kx(rx(xx,Ex-1),hx)]=Ex-1-Qx,Gx=Qx+Zx[Ax=Kx(rx(xx,Ex),hx)],Zx[Ax]=Ex-Qx}while(vx(xx,Ex,Gx));if(!wx)break;Sx=Kx(rx(xx,Ex+=1),hx)}return nx<bx&&(Tx=Bx(xx,nx,bx-nx,cx,Tx)),Tx}function Tx(xx){this.array=xx}Tx.prototype.maxCompressedLength=function(){var xx=this.array.length;return 32+xx+Math.floor(xx/6)},Tx.prototype.compressToBuffer=function(xx){var Ex,Hx=this.array,Kx=Hx.length,rx=0,vx=0;for(vx=function(xx,Ex,Hx){do{Ex[Hx]=127&xx,(xx>>>=7)>0&&(Ex[Hx]+=128),Hx+=1}while(xx>0);return Hx}(Kx,xx,vx);rx<Kx;)vx=cx(Hx,rx,Ex=Math.min(Kx-rx,65536),xx,vx),rx+=Ex;return vx},Ex.b=Tx},8:(xx,Ex)=>{var Hx=[0,255,65535,16777215,4294967295];function Kx(xx,Ex,Hx,Kx,rx){var vx;for(vx=0;vx<rx;vx++)Hx[Kx+vx]=xx[Ex+vx]}function rx(xx,Ex,Hx,Kx){var rx;for(rx=0;rx<Kx;rx++)xx[Ex+rx]=xx[Ex-Hx+rx]}function vx(xx){this.array=xx,this.pos=0}vx.prototype.readUncompressedLength=function(){for(var xx,Ex,Hx=0,Kx=0;Kx<32&&this.pos<this.array.length;){if(xx=this.array[this.pos],this.pos+=1,(Ex=127&xx)<<Kx>>>Kx!==Ex)return-1;if(Hx|=Ex<<Kx,xx<128)return Hx;Kx+=7}return-1},vx.prototype.uncompressToBuffer=function(xx){for(var Ex,vx,Bx,ox,fx=this.array,cx=fx.length,Tx=this.pos,px=0;Tx<fx.length;)if(Ex=fx[Tx],Tx+=1,0===(3&Ex)){if((vx=1+(Ex>>>2))>60){if(Tx+3>=cx)return!1;Bx=vx-60,vx=1+((vx=fx[Tx]+(fx[Tx+1]<<8)+(fx[Tx+2]<<16)+(fx[Tx+3]<<24))&Hx[Bx]),Tx+=Bx}if(Tx+vx>cx)return!1;Kx(fx,Tx,xx,px,vx),Tx+=vx,px+=vx}else{switch(3&Ex){case 1:vx=4+(Ex>>>2&7),ox=fx[Tx]+(Ex>>>5<<8),Tx+=1;break;case 2:if(Tx+1>=cx)return!1;vx=1+(Ex>>>2),ox=fx[Tx]+(fx[Tx+1]<<8),Tx+=2;break;case 3:if(Tx+3>=cx)return!1;vx=1+(Ex>>>2),ox=fx[Tx]+(fx[Tx+1]<<8)+(fx[Tx+2]<<16)+(fx[Tx+3]<<24),Tx+=4}if(0===ox||ox>px)return!1;rx(xx,px,ox,vx),px+=vx}return!0},Ex.d=vx}},Ex={};var Hx=function Hx(Kx){var rx=Ex[Kx];if(void 0!==rx)return rx.exports;var vx=Ex[Kx]={exports:{}};return xx[Kx](vx,vx.exports,Hx),vx.exports}(5);function Kx(xx){const Ex=(new TextEncoder).encode(xx);return{bytes:(0,Hx.c)(Ex),inflatedBytes:Ex.byteLength}}const rx=self;self.onmessage=xx=>{const{id:Ex,text:Hx}=xx.data,vx={id:Ex,...Kx(Hx)};rx.postMessage(vx,[vx.bytes.buffer])}})();', "Worker", void 0, Hx.p + "replayDomChunk.worker.5866cc92.worker.js")
    }
    class Bx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = xx, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(xx) {
        return new Promise(((Ex, Hx) => {
          var Kx;
          const rx = null !== (Kx = this.worker) && void 0 !== Kx ? Kx : this.start();
          if (null === rx) return void Hx(this.failure);
          const vx = this.nextId++;
          this.waiting.set(vx, {
            resolve: Ex,
            reject: Hx
          });
          const Bx = {
            id: vx,
            text: xx
          };
          rx.postMessage(Bx), this.watchdog ??= this.startWatchdog()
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
          this.worker = new vx
        } catch (xx) {
          return this.broke(`didn't start: ${String(xx)}`), null
        }
        return this.worker.onmessage = xx => {
          const {
            id: Ex,
            bytes: Hx,
            inflatedBytes: Kx
          } = xx.data, rx = this.waiting.get(Ex);
          this.waiting.delete(Ex), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === rx || void 0 === rx || rx.resolve({
            bytes: Hx,
            inflatedBytes: Kx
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
        var Ex;
        this.failure ??= xx, this.stopWatchdog(), null === (Ex = this.worker) || void 0 === Ex || Ex.terminate(), this.worker = null;
        for (const {
            reject: Hx
          }
          of this.waiting.values()) Hx(xx);
        this.waiting.clear()
      }
    }
  },
  41008: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx
    });
    var Kx = Hx(41010);

    function rx(xx) {
      const Ex = (new TextEncoder).encode(xx);
      return {
        bytes: (0, Kx.c)(Ex),
        inflatedBytes: Ex.byteLength
      }
    }
  },
  41036: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx
    });
    const Kx = 20;
    let rx = Date.now() - performance.now();

    function vx() {
      const xx = performance.now(),
        Ex = Date.now();
      return Math.abs(Ex - (xx + rx)) > Kx && (rx = Ex - xx), xx + rx
    }
  },
  41038: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx
    });
    var Kx = Hx(41040),
      rx = Hx(41047),
      vx = Hx(1404);

    function Bx() {
      return {
        segmentUploadUrl: `${vx.clientSideServerUrls.indexUrl}${Kx.l}`,
        manifestUrl: `${vx.clientSideServerUrls.indexUrl}${Kx.g}`,
        timeline: {
          url: `${vx.clientSideServerUrls.indexUrl}${rx.l}`,
          maxEvents: rx.f,
          maxBodyBytes: rx.c
        }
      }
    }
  },
  41054: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      i: () => Bx,
      l: () => vx
    });
    var Kx = Hx(2065);
    const rx = 32768;

    function vx(xx) {
      return (new TextEncoder).encode(xx).byteLength
    }
    const Bx = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(xx, Ex, Hx, rx, vx) {
        if (this.inFlightBytes + Hx > 49152) return await fetch(xx, Ex);
        this.inFlightBytes += Hx, this.countLabel(rx, 1), null === vx || void 0 === vx || vx(!0);
        const Bx = () => {
          this.inFlightBytes -= Hx, this.countLabel(rx, -1)
        };
        let ox;
        try {
          ox = await fetch(xx, {
            ...Ex,
            keepalive: !0
          })
        } catch (cx) {
          var fx;
          if (Bx(), null !== (fx = Ex.signal) && void 0 !== fx && fx.aborted || (0, Kx.c)()) throw cx;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", cx), null === vx || void 0 === vx || vx(!1), await fetch(xx, Ex)
        }
        return Bx(), ox
      }
      isInFlight(xx) {
        var Ex;
        return (null !== (Ex = this.inFlightLabels.get(xx)) && void 0 !== Ex ? Ex : 0) > 0
      }
      sendBeacon(xx, Ex) {
        const Hx = vx(Ex);
        return !(this.inFlightBytes + Hx > 57344) && this.beaconSent(navigator.sendBeacon(xx, new Blob([Ex], {
          type: "text/plain"
        })), Hx)
      }
      sendUploadBeacon(xx, Ex, Hx) {
        return !(this.inFlightBytes + Hx > 40960) && this.beaconSent(navigator.sendBeacon(xx, Ex), Hx)
      }
      countLabel(xx, Ex) {
        var Hx;
        void 0 !== xx && this.inFlightLabels.set(xx, (null !== (Hx = this.inFlightLabels.get(xx)) && void 0 !== Hx ? Hx : 0) + Ex)
      }
      beaconSent(xx, Ex) {
        return xx && (this.inFlightBytes += Ex, setTimeout((() => {
          this.inFlightBytes -= Ex
        }), 1e4)), xx
      }
    }
  },
  41061: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx
    });
    var Kx = Hx(41054),
      rx = Hx(1415);
    const vx = 6e4;
    async function Bx(xx, Ex) {
      const Hx = JSON.stringify(Ex);
      try {
        const Ex = await Kx.i.fetch(xx, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: Hx,
          signal: (0, rx.z)(vx)
        }, (0, Kx.l)(Hx));
        return await async function(xx) {
          if (!xx.ok) return 413 === xx.status ? "refused" : "retryLater";
          const Ex = await xx.json();
          return "rejected" in Ex ? (console.warn(`Session replay manifest refused: ${Ex.reason}`), Ex.retryable ? "retryLater" : "refused") : "uploaded"
        }(Ex)
      } catch (Bx) {
        return console.warn("Session replay manifest upload failed.", Bx), "retryLater"
      }
    }
  },
  41067: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox,
      i: () => fx
    });
    var Kx = Hx(41054);
    const rx = 16384,
      vx = 100,
      Bx = (0, Kx.l)(',"domSegments":[]');

    function ox(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rx;
      const {
        domSegments: ox,
        ...fx
      } = xx.manifest, cx = () => ({
        ...xx,
        manifest: {
          ...fx,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Tx = (0, Kx.l)(JSON.stringify(cx())), px = [];
      let hx = {
          request: cx(),
          items: []
        },
        Px = Tx;
      const Zx = (xx, Ex) => {
          var Hx;
          return "domSegments" === Ex ? null !== (Hx = xx.manifest.domSegments) && void 0 !== Hx ? Hx : [] : "creatorGrants" === Ex ? xx.creatorGrants : xx.manifest[Ex]
        },
        jx = (xx, Ex, Hx) => Hx + (xx.length > 0 ? 1 : "domSegments" === Ex.list ? Bx : 0);
      for (const rx of Ex) {
        const xx = (0, Kx.l)(JSON.stringify(rx.value));
        let Ex = Zx(hx.request, rx.list);
        hx.items.length > 0 && (Px + jx(Ex, rx, xx) > Hx || Ex.length >= vx) && (px.push(hx), hx = {
          request: cx(),
          items: []
        }, Px = Tx, Ex = Zx(hx.request, rx.list)), Px += jx(Ex, rx, xx), "domSegments" === rx.list && (hx.request.manifest.domSegments = Ex), Ex.push(rx.value), hx.items.push(rx)
      }
      return px.push(hx), px
    }

    function fx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx;
      return ox(xx, function(xx) {
        var Ex;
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
        }))), ...(null !== (Ex = xx.manifest.domSegments) && void 0 !== Ex ? Ex : []).map((xx => ({
          list: "domSegments",
          value: xx
        })))]
      }(xx), Ex).map((xx => {
        let {
          request: Ex
        } = xx;
        return Ex
      }))
    }
  },
  41082: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx
    });
    class Kx extends Error {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(xx), this.status = Ex, this.storageCode = Hx
      }
    }
  },
  41047: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx,
      f: () => vx,
      g: () => Bx,
      i: () => ox,
      l: () => Kx
    });
    const Kx = "/index/replay/timeline",
      rx = 102400,
      vx = 100,
      Bx = 64,
      ox = 32768
  },
  41040: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      d: () => fx,
      g: () => rx,
      i: () => vx,
      l: () => Kx,
      n: () => Bx
    });
    const Kx = "/index/replay/segment-upload-url",
      rx = "/index/replay/manifest";
    const vx = 65536;

    function Bx(xx) {
      return {
        count: Math.ceil(xx.segmentDurationMs / xx.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * xx.bitrate / 8 * (xx.partDurationMs / 1e3)) + 32768
      }
    }
    const ox = 24576,
      fx = (Math.ceil(ox / 3), 432e5)
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);