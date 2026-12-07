export const id = 316;
export const ids = [316];
export const modules = {
  43673: (xx, px, gx) => {
    gx.d(px, {
      b: () => zx
    });
    var Zx = gx(6329);
    const Px = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function Ux(xx) {
      return new Promise(((px, gx) => {
        xx.onsuccess = () => {
          px(xx.result)
        }, xx.onerror = () => {
          gx(xx.error)
        }
      }))
    }

    function bx(xx) {
      return new Promise(((px, gx) => {
        xx.oncomplete = () => {
          px()
        }, xx.onerror = () => {
          gx(xx.error)
        }, xx.onabort = () => {
          var px;
          gx(null !== (px = xx.error) && void 0 !== px ? px : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function Fx(xx) {
      return IDBKeyRange.bound([xx], [xx, []])
    }

    function fx(xx, px) {
      return IDBKeyRange.bound([xx, px], [xx, px, []])
    }
    class zx {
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
        this.write(["recordings"], (px => {
          px.objectStore("recordings").put(xx)
        }))
      }
      putVideoSequence(xx, px, gx) {
        this.write(["recordings", "videoSequences"], (Zx => {
          Zx.objectStore("recordings").put(xx), Zx.objectStore("videoSequences").put({
            recordingId: xx.recordingId,
            segmentId: px,
            sequence: gx
          })
        }))
      }
      appendVideo(xx, px) {
        this.write(["videoHeaders", "videoChunks"], (gx => {
          gx.objectStore("videoHeaders").put(xx);
          const Zx = gx.objectStore("videoChunks");
          for (const xx of px) Zx.put(xx)
        }))
      }
      putVideoProgress(xx, px) {
        this.write(["videoProgress", "videoChunks"], (gx => {
          if (gx.objectStore("videoProgress").put(xx), px > 0) {
            const {
              recordingId: Zx,
              segmentId: Px
            } = xx;
            gx.objectStore("videoChunks").delete(IDBKeyRange.bound([Zx, Px, 0], [Zx, Px, px], !1, !0))
          }
        }))
      }
      removeVideoChunks(xx, px) {
        this.write(["videoChunks"], (gx => {
          gx.objectStore("videoChunks").delete(fx(xx, px))
        }))
      }
      removeVideo(xx, px) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (gx => {
          gx.objectStore("videoHeaders").delete([xx, px]), gx.objectStore("videoChunks").delete(fx(xx, px)), gx.objectStore("videoSequences").delete([xx, px]), gx.objectStore("videoProgress").delete([xx, px])
        }))
      }
      putTelemetry(xx) {
        this.write(["telemetry"], (px => {
          px.objectStore("telemetry").put(xx)
        }))
      }
      removeTelemetry(xx, px) {
        this.write(["telemetry"], (gx => {
          gx.objectStore("telemetry").delete([xx, px])
        }))
      }
      putDom(xx) {
        this.write(["dom"], (px => {
          px.objectStore("dom").put(xx)
        }))
      }
      queueDom(xx, px, gx) {
        this.write(["recordings", "dom", "domTail"], (Zx => {
          Zx.objectStore("recordings").put(xx), Zx.objectStore("dom").put(px), Zx.objectStore("domTail").delete(fx(px.recordingId, gx))
        }), (Zx => {
          console.warn(`Session replay couldn't journal page recording chunk ${px.sequence}; a closing tab may lose it.`, Zx), this.write(["recordings", "domTail"], (Zx => {
            Zx.objectStore("recordings").put(xx), Zx.objectStore("domTail").delete(fx(px.recordingId, gx))
          }))
        }))
      }
      putDomTail(xx) {
        this.tailRecordings.add(xx.recordingId), this.write(["domTail"], (px => {
          px.objectStore("domTail").put(xx)
        }))
      }
      removeDomTail(xx, px) {
        this.write(["domTail"], (gx => {
          gx.objectStore("domTail").delete(fx(xx, px))
        }))
      }
      removeDom(xx, px) {
        this.write(["dom"], (gx => {
          gx.objectStore("dom").delete([xx, px])
        }))
      }
      putTimeline(xx) {
        this.write(["timeline"], (px => {
          px.objectStore("timeline").put(xx)
        }))
      }
      removeTimeline(xx, px) {
        0 !== px.length && this.write(["timeline"], (gx => {
          const Zx = gx.objectStore("timeline");
          for (const Px of px) Zx.delete([xx, Px])
        }))
      }
      async listRecordings() {
        const xx = await this.open();
        return await Ux(xx.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(xx) {
        const px = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          gx = Fx(xx.recordingId),
          Zx = xx => Ux(px.objectStore(xx).getAll(gx)),
          [Px, bx, fx, zx, kx, sx, ax, wx] = await Promise.all([Zx("videoHeaders"), Zx("videoChunks"), Zx("videoSequences"), Zx("videoProgress"), Zx("telemetry"), Zx("dom"), Zx("domTail"), Zx("timeline")]);
        return {
          recording: xx,
          telemetry: kx,
          dom: sx,
          domTails: ax,
          timeline: wx,
          video: Px.map((xx => {
            var px, gx, Zx;
            return {
              header: xx,
              sequence: null !== (px = null === (gx = fx.find((px => px.segmentId === xx.segmentId))) || void 0 === gx ? void 0 : gx.sequence) && void 0 !== px ? px : null,
              progress: null !== (Zx = zx.find((px => px.segmentId === xx.segmentId))) && void 0 !== Zx ? Zx : null,
              chunks: bx.filter((px => px.segmentId === xx.segmentId))
            }
          }))
        }
      }
      async deleteRecording(xx) {
        const px = (await this.open()).transaction([...Px], "readwrite");
        px.objectStore("recordings").delete(xx);
        for (const gx of Px.slice(1)) px.objectStore(gx).delete(Fx(xx));
        await bx(px)
      }
      async forgetSent(xx, px) {
        const gx = (await this.open()).transaction([...Px], "readwrite"),
          {
            recordingId: Zx
          } = xx;
        gx.objectStore("recordings").put(xx);
        for (const Px of px.videoSegmentIds) gx.objectStore("videoHeaders").delete([Zx, Px]), gx.objectStore("videoChunks").delete(fx(Zx, Px)), gx.objectStore("videoSequences").delete([Zx, Px]), gx.objectStore("videoProgress").delete([Zx, Px]);
        for (const Px of px.telemetrySequences) gx.objectStore("telemetry").delete([Zx, Px]);
        for (const Px of px.domSequences) gx.objectStore("dom").delete([Zx, Px]);
        for (const Px of px.domTailChunks) gx.objectStore("domTail").delete(fx(Zx, Px));
        for (const Px of px.timelineUuids) gx.objectStore("timeline").delete([Zx, Px]);
        await bx(gx)
      }
      write(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx => {
          this.fail(xx)
        };
        if (this.failed) return;
        const Zx = Zx => {
          try {
            var Px;
            const Ux = Zx.transaction(xx, "readwrite");
            px(Ux), null === (Px = Ux.commit) || void 0 === Px || Px.call(Ux), bx(Ux).catch(gx)
          } catch (Ux) {
            gx(Ux)
          }
        };
        null === this.db ? this.open().then(Zx, (xx => {
          this.fail(xx)
        })) : Zx(this.db)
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
          const px = this.db.transaction(["domTail"], "readwrite");
          for (const xx of this.tailRecordings) px.objectStore("domTail").delete(Fx(xx));
          bx(px).catch(xx)
        } catch (px) {
          xx(px)
        }
      }
      open() {
        return this.opening ??= new Promise(((xx, px) => {
          const gx = indexedDB.open(Zx.i, 5);
          gx.onupgradeneeded = xx => {
            const px = gx.result;
            xx.oldVersion < 1 && (px.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), px.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), px.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), px.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), px.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), xx.oldVersion < 2 && px.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), xx.oldVersion < 3 && px.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), xx.oldVersion < 4 && px.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), px.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let Px = !1;
          gx.onblocked = () => {
            Px = !0, px(new Error("An older tab holds the upload journal at an earlier version"))
          }, gx.onsuccess = () => {
            Px ? gx.result.close() : (this.db = gx.result, this.db.onversionchange = () => {
              var xx;
              this.dropTails(), null === (xx = this.db) || void 0 === xx || xx.close(), this.db = null, this.opening = null
            }, xx(gx.result))
          }, gx.onerror = () => {
            px(gx.error)
          }
        })), this.opening
      }
    }
  },
  43646: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx,
      d: () => Ux,
      e: () => Fx
    });
    var Zx = gx(43627);
    const Px = new TextEncoder;

    function Ux(xx, px) {
      return new Blob([Px.encode(`${JSON.stringify(xx)}\n`), px], {
        type: "text/plain"
      })
    }
    class bx {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = xx, this.relay = px, this.nowMs = gx, this.refused = !1, this.skipUntilMs = 0
      }
      async send(xx, px, gx, Px, bx) {
        if (this.goesDirect(px, gx)) return null;
        const Fx = Ux({
            token: this.token,
            contentType: gx,
            target: xx
          }, px),
          fx = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Fx,
            signal: Px
          };
        let zx;
        try {
          const xx = px.byteLength <= Zx.c ? await Zx.d.fetch(this.relay.url, fx, Fx.size, gx) : await fetch(this.relay.url, fx);
          if (!xx.ok) throw new Error(`HTTP ${xx.status}`);
          if (zx = await xx.json(), "refused" !== zx.outcome && ("forwarded" !== zx.outcome || !Number.isInteger(zx.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(zx)}`)
        } catch (kx) {
          if (!0 === (null === bx || void 0 === bx ? void 0 : bx.aborted)) throw kx;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", kx), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === zx.outcome ? (console.info(`Session replay's part joiner refused to relay (${zx.reason}); uploading straight to storage.`), this.refused = !0, null) : zx.status
      }
      beacon(xx, px, gx, Zx) {
        if (this.goesDirect(px, gx)) return null;
        const Px = Ux({
          token: this.token,
          contentType: gx,
          target: xx
        }, px);
        return Zx.sendUploadBeacon(this.relay.url, Px, Px.size)
      }
      goesDirect(xx, px) {
        return this.refused || this.nowMs() < this.skipUntilMs || xx.byteLength > this.relay.maxBytes || "video/mp4" === px
      }
    }

    function Fx(xx) {
      return void 0 === (null === xx || void 0 === xx ? void 0 : xx.relay) ? null : new bx(xx.token, xx.relay)
    }
    class fx {
      constructor() {
        this.relays = new Map
      }
      for (xx) {
        let px = this.relays.get(xx.recordingId);
        return void 0 === px && (px = Fx(xx.partJoiner), this.relays.set(xx.recordingId, px)), px
      }
    }
  },
  43657: (xx, px, gx) => {
    gx.d(px, {
      c: () => Nx,
      e: () => wx,
      i: () => fx
    });
    var Zx = gx(43627),
      Px = gx(1455),
      Ux = gx(43653);
    const bx = 1024;

    function Fx(xx) {
      return 6e4 + Math.ceil(xx / 16384 * 1e3)
    }

    function fx(xx, px, gx) {
      const Px = new FormData;
      let Ux = px.byteLength + bx;
      for (const [bx, Fx] of Object.entries(xx.fields)) Px.append(bx, Fx), Ux += (0, Zx.f)(bx) + (0, Zx.f)(Fx);
      return Px.append("file", new Blob([px], {
        type: gx
      })), {
        form: Px,
        byteLength: Ux
      }
    }

    function zx(xx, px, gx) {
      return new Ux.d(`Segment ${xx} failed with ${px}${null===gx?"":` (${gx})`}`, px, gx)
    }

    function kx(xx) {
      if (xx < 200 || xx > 299) throw zx("POST", xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function sx(xx, px) {
      if ((xx < 200 || xx > 299) && (!px || 412 !== xx)) throw zx("PUT", xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function ax(xx) {
      var px, gx;
      if (xx.ok) return null;
      let Zx;
      try {
        Zx = await xx.text()
      } catch (Px) {
        return console.warn("Session replay couldn't read storage's error answer", Px), null
      }
      return null !== (px = null === (gx = /<Code>([^<]+)<\/Code>/.exec(Zx)) || void 0 === gx ? void 0 : gx[1]) && void 0 !== px ? px : null
    }
    class wx {
      constructor(xx) {
        var px;
        let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = xx, this.deadline = void 0, this.relay = void 0, this.deadline = gx.deadline, this.relay = null !== (px = gx.relay) && void 0 !== px ? px : null
      }
      requestPutUrl(xx) {
        return this.presign(xx)
      }
      requestPostTargets(xx) {
        return this.presign(xx)
      }
      async presign(xx) {
        const px = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(xx),
          signal: this.signal(6e4)
        });
        if (!px.ok) throw new Ux.d(`Segment presign failed with ${px.status}`, px.status);
        return await px.json()
      }
      async put(xx, px, gx, Px) {
        const Ux = await this.sendThroughRelay({
          method: "PUT",
          url: xx,
          ifNoneMatch: Px
        }, px, gx);
        if (null !== Ux) return void sx(Ux, Px);
        const bx = {
            method: "PUT",
            headers: {
              "Content-Type": gx,
              ...Px ? {
                "If-None-Match": "*"
              } : {}
            },
            body: px,
            signal: this.signal(Fx(px.byteLength))
          },
          fx = px.byteLength <= Zx.c ? await Zx.d.fetch(xx, bx, px.byteLength, gx) : await fetch(xx, bx);
        sx(fx.status, Px, await ax(fx))
      }
      async post(xx, px, gx) {
        const Px = await this.sendThroughRelay({
          method: "POST",
          url: xx.url,
          fields: xx.fields
        }, px, gx);
        if (null !== Px) return void kx(Px);
        const {
          form: Ux,
          byteLength: bx
        } = fx(xx, px, gx), zx = {
          method: "POST",
          body: Ux,
          signal: this.signal(Fx(bx))
        }, sx = bx <= Zx.c ? await Zx.d.fetch(xx.url, zx, bx, gx) : await fetch(xx.url, zx);
        kx(sx.status, await ax(sx))
      }
      async sendThroughRelay(xx, px, gx) {
        return null === this.relay ? null : await this.relay.send(xx, px, gx, this.signal(Fx(px.byteLength)), this.deadline)
      }
      signal(xx) {
        const px = (0, Px.r)(xx);
        return void 0 === this.deadline ? px : (0, Px.j)([this.deadline, px])
      }
    }
    class Nx {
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
  43608: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(39163),
      Px = gx.n(Zx);

    function Ux() {
      return Px()('(()=>{var xx={14:(xx,px,gx)=>{function Zx(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Px(xx){return xx instanceof Uint8Array&&(!Zx()||!Buffer.isBuffer(xx))}function Ux(xx){return xx instanceof ArrayBuffer}function bx(xx){return!!Zx()&&Buffer.isBuffer(xx)}var Fx=gx(18).e,fx=gx(23).e,zx="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";px.c=function(xx){if(!Px(xx)&&!Ux(xx)&&!bx(xx))throw new TypeError(zx);var px=!1,gx=!1;Px(xx)?px=!0:Ux(xx)&&(gx=!0,xx=new Uint8Array(xx));var Zx,Fx,kx,sx=new fx(xx),ax=sx.maxCompressedLength();if(px?(Zx=new Uint8Array(ax),kx=sx.compressToBuffer(Zx)):gx?(Zx=new ArrayBuffer(ax),Fx=new Uint8Array(Zx),kx=sx.compressToBuffer(Fx)):(Zx=Buffer.alloc(ax),kx=sx.compressToBuffer(Zx)),!Zx.slice){var wx=new Uint8Array(Array.prototype.slice.call(Zx,0,kx));if(px)return wx;if(gx)return wx.buffer;throw new Error("Not implemented")}return Zx.slice(0,kx)}},23:(xx,px)=>{var gx=new Array(15);function Zx(xx,px){return 506832829*xx>>>px}function Px(xx,px){return xx[px]+(xx[px+1]<<8)+(xx[px+2]<<16)+(xx[px+3]<<24)}function Ux(xx,px,gx){return xx[px]===xx[gx]&&xx[px+1]===xx[gx+1]&&xx[px+2]===xx[gx+2]&&xx[px+3]===xx[gx+3]}function bx(xx,px,gx,Zx,Px){return gx<=60?(Zx[Px]=gx-1<<2,Px+=1):gx<256?(Zx[Px]=240,Zx[Px+1]=gx-1,Px+=2):(Zx[Px]=244,Zx[Px+1]=gx-1&255,Zx[Px+2]=gx-1>>>8,Px+=3),function(xx,px,gx,Zx,Px){var Ux;for(Ux=0;Ux<Px;Ux++)gx[Zx+Ux]=xx[px+Ux]}(xx,px,Zx,Px,gx),Px+gx}function Fx(xx,px,gx,Zx){return Zx<12&&gx<2048?(xx[px]=1+(Zx-4<<2)+(gx>>>8<<5),xx[px+1]=255&gx,px+2):(xx[px]=2+(Zx-1<<2),xx[px+1]=255&gx,xx[px+2]=gx>>>8,px+3)}function fx(xx,px,gx,Zx){for(;Zx>=68;)px=Fx(xx,px,gx,64),Zx-=64;return Zx>64&&(px=Fx(xx,px,gx,60),Zx-=60),Fx(xx,px,gx,Zx)}function zx(xx,px,Fx,zx,kx){for(var sx=1;1<<sx<=Fx&&sx<=14;)sx+=1;var ax=32-(sx-=1);"undefined"===typeof gx[sx]&&(gx[sx]=new Uint16Array(1<<sx));var wx,Nx=gx[sx];for(wx=0;wx<Nx.length;wx++)Nx[wx]=0;var lx,Ix,cx,vx,dx,Yx,qx,hx,nx,ox,Lx=px+Fx,Tx=px,Cx=px,Hx=!0;if(Fx>=15)for(lx=Lx-15,cx=Zx(Px(xx,px+=1),ax);Hx;){Yx=32,vx=px;do{if(Ix=cx,qx=Yx>>>5,Yx+=1,vx=(px=vx)+qx,px>lx){Hx=!1;break}cx=Zx(Px(xx,vx),ax),dx=Tx+Nx[Ix],Nx[Ix]=px-Tx}while(!Ux(xx,px,dx));if(!Hx)break;kx=bx(xx,Cx,px-Cx,zx,kx);do{for(hx=px,nx=4;px+nx<Lx&&xx[px+nx]===xx[dx+nx];)nx+=1;if(px+=nx,kx=fx(zx,kx,hx-dx,nx),Cx=px,px>=lx){Hx=!1;break}Nx[Zx(Px(xx,px-1),ax)]=px-1-Tx,dx=Tx+Nx[ox=Zx(Px(xx,px),ax)],Nx[ox]=px-Tx}while(Ux(xx,px,dx));if(!Hx)break;cx=Zx(Px(xx,px+=1),ax)}return Cx<Lx&&(kx=bx(xx,Cx,Lx-Cx,zx,kx)),kx}function kx(xx){this.array=xx}kx.prototype.maxCompressedLength=function(){var xx=this.array.length;return 32+xx+Math.floor(xx/6)},kx.prototype.compressToBuffer=function(xx){var px,gx=this.array,Zx=gx.length,Px=0,Ux=0;for(Ux=function(xx,px,gx){do{px[gx]=127&xx,(xx>>>=7)>0&&(px[gx]+=128),gx+=1}while(xx>0);return gx}(Zx,xx,Ux);Px<Zx;)Ux=zx(gx,Px,px=Math.min(Zx-Px,65536),xx,Ux),Px+=px;return Ux},px.e=kx},18:(xx,px)=>{var gx=[0,255,65535,16777215,4294967295];function Zx(xx,px,gx,Zx,Px){var Ux;for(Ux=0;Ux<Px;Ux++)gx[Zx+Ux]=xx[px+Ux]}function Px(xx,px,gx,Zx){var Px;for(Px=0;Px<Zx;Px++)xx[px+Px]=xx[px-gx+Px]}function Ux(xx){this.array=xx,this.pos=0}Ux.prototype.readUncompressedLength=function(){for(var xx,px,gx=0,Zx=0;Zx<32&&this.pos<this.array.length;){if(xx=this.array[this.pos],this.pos+=1,(px=127&xx)<<Zx>>>Zx!==px)return-1;if(gx|=px<<Zx,xx<128)return gx;Zx+=7}return-1},Ux.prototype.uncompressToBuffer=function(xx){for(var px,Ux,bx,Fx,fx=this.array,zx=fx.length,kx=this.pos,sx=0;kx<fx.length;)if(px=fx[kx],kx+=1,0===(3&px)){if((Ux=1+(px>>>2))>60){if(kx+3>=zx)return!1;bx=Ux-60,Ux=1+((Ux=fx[kx]+(fx[kx+1]<<8)+(fx[kx+2]<<16)+(fx[kx+3]<<24))&gx[bx]),kx+=bx}if(kx+Ux>zx)return!1;Zx(fx,kx,xx,sx,Ux),kx+=Ux,sx+=Ux}else{switch(3&px){case 1:Ux=4+(px>>>2&7),Fx=fx[kx]+(px>>>5<<8),kx+=1;break;case 2:if(kx+1>=zx)return!1;Ux=1+(px>>>2),Fx=fx[kx]+(fx[kx+1]<<8),kx+=2;break;case 3:if(kx+3>=zx)return!1;Ux=1+(px>>>2),Fx=fx[kx]+(fx[kx+1]<<8)+(fx[kx+2]<<16)+(fx[kx+3]<<24),kx+=4}if(0===Fx||Fx>sx)return!1;Px(xx,sx,Fx,Ux),sx+=Ux}return!0},px.e=Ux}},px={};var gx=function gx(Zx){var Px=px[Zx];if(void 0!==Px)return Px.exports;var Ux=px[Zx]={exports:{}};return xx[Zx](Ux,Ux.exports,gx),Ux.exports}(14);function Zx(xx){const px=(new TextEncoder).encode(xx);return{bytes:(0,gx.c)(px),inflatedBytes:px.byteLength}}const Px=self;self.onmessage=xx=>{const{id:px,text:gx}=xx.data,Ux={id:px,...Zx(gx)};Px.postMessage(Ux,[Ux.bytes.buffer])}})();', "Worker", void 0, gx.p + "replayDomChunk.worker.3258075a.worker.js")
    }
    class bx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = xx, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(xx) {
        return new Promise(((px, gx) => {
          var Zx;
          const Px = null !== (Zx = this.worker) && void 0 !== Zx ? Zx : this.start();
          if (null === Px) return void gx(this.failure);
          const Ux = this.nextId++;
          this.waiting.set(Ux, {
            resolve: px,
            reject: gx
          });
          const bx = {
            id: Ux,
            text: xx
          };
          Px.postMessage(bx), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Ux
        } catch (xx) {
          return this.broke(`didn't start: ${String(xx)}`), null
        }
        return this.worker.onmessage = xx => {
          const {
            id: px,
            bytes: gx,
            inflatedBytes: Zx
          } = xx.data, Px = this.waiting.get(px);
          this.waiting.delete(px), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Px || void 0 === Px || Px.resolve({
            bytes: gx,
            inflatedBytes: Zx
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
        var px;
        this.failure ??= xx, this.stopWatchdog(), null === (px = this.worker) || void 0 === px || px.terminate(), this.worker = null;
        for (const {
            reject: gx
          }
          of this.waiting.values()) gx(xx);
        this.waiting.clear()
      }
    }
  },
  43588: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    var Zx = gx(43596);

    function Px(xx) {
      const px = (new TextEncoder).encode(xx);
      return {
        bytes: (0, Zx.d)(px),
        inflatedBytes: px.byteLength
      }
    }
  },
  43614: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    const Zx = 20;
    let Px = Date.now() - performance.now();

    function Ux() {
      const xx = performance.now(),
        px = Date.now();
      return Math.abs(px - (xx + Px)) > Zx && (Px = px - xx), xx + Px
    }
  },
  43617: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx
    });
    var Zx = gx(43619),
      Px = gx(43624),
      Ux = gx(1444);

    function bx() {
      return {
        segmentUploadUrl: `${Ux.clientSideServerUrls.indexUrl}${Zx.m}`,
        manifestUrl: `${Ux.clientSideServerUrls.indexUrl}${Zx.j}`,
        timeline: {
          url: `${Ux.clientSideServerUrls.indexUrl}${Px.j}`,
          maxEvents: Px.e,
          maxBodyBytes: Px.b
        }
      }
    }
  },
  43627: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px,
      d: () => bx,
      f: () => Ux
    });
    var Zx = gx(2039);
    const Px = 32768;

    function Ux(xx) {
      return (new TextEncoder).encode(xx).byteLength
    }
    const bx = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(xx, px, gx, Px, Ux) {
        if (this.inFlightBytes + gx > 49152) return await fetch(xx, px);
        this.inFlightBytes += gx, this.countLabel(Px, 1), null === Ux || void 0 === Ux || Ux(!0);
        const bx = () => {
          this.inFlightBytes -= gx, this.countLabel(Px, -1)
        };
        let Fx;
        try {
          Fx = await fetch(xx, {
            ...px,
            keepalive: !0
          })
        } catch (zx) {
          var fx;
          if (bx(), null !== (fx = px.signal) && void 0 !== fx && fx.aborted || (0, Zx.c)()) throw zx;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", zx), null === Ux || void 0 === Ux || Ux(!1), await fetch(xx, px)
        }
        return bx(), Fx
      }
      isInFlight(xx) {
        var px;
        return (null !== (px = this.inFlightLabels.get(xx)) && void 0 !== px ? px : 0) > 0
      }
      sendBeacon(xx, px) {
        const gx = Ux(px);
        return !(this.inFlightBytes + gx > 57344) && this.beaconSent(navigator.sendBeacon(xx, new Blob([px], {
          type: "text/plain"
        })), gx)
      }
      sendUploadBeacon(xx, px, gx) {
        return !(this.inFlightBytes + gx > 40960) && this.beaconSent(navigator.sendBeacon(xx, px), gx)
      }
      countLabel(xx, px) {
        var gx;
        void 0 !== xx && this.inFlightLabels.set(xx, (null !== (gx = this.inFlightLabels.get(xx)) && void 0 !== gx ? gx : 0) + px)
      }
      beaconSent(xx, px) {
        return xx && (this.inFlightBytes += px, setTimeout((() => {
          this.inFlightBytes -= px
        }), 1e4)), xx
      }
    }
  },
  43633: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx
    });
    var Zx = gx(43627),
      Px = gx(1455);
    const Ux = 6e4;
    async function bx(xx, px) {
      const gx = JSON.stringify(px);
      try {
        const px = await Zx.d.fetch(xx, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: gx,
          signal: (0, Px.r)(Ux)
        }, (0, Zx.f)(gx));
        return await async function(xx) {
          if (!xx.ok) return 413 === xx.status ? "refused" : "retryLater";
          const px = await xx.json();
          return "rejected" in px ? (console.warn(`Session replay manifest refused: ${px.reason}`), px.retryable ? "retryLater" : "refused") : "uploaded"
        }(px)
      } catch (bx) {
        return console.warn("Session replay manifest upload failed.", bx), "retryLater"
      }
    }
  },
  43637: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      i: () => fx
    });
    var Zx = gx(43627);
    const Px = 16384,
      Ux = 100,
      bx = (0, Zx.f)(',"domSegments":[]');

    function Fx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Px;
      const {
        domSegments: Fx,
        ...fx
      } = xx.manifest, zx = () => ({
        ...xx,
        manifest: {
          ...fx,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), kx = (0, Zx.f)(JSON.stringify(zx())), sx = [];
      let ax = {
          request: zx(),
          items: []
        },
        wx = kx;
      const Nx = (xx, px) => {
          var gx;
          return "domSegments" === px ? null !== (gx = xx.manifest.domSegments) && void 0 !== gx ? gx : [] : "creatorGrants" === px ? xx.creatorGrants : xx.manifest[px]
        },
        lx = (xx, px, gx) => gx + (xx.length > 0 ? 1 : "domSegments" === px.list ? bx : 0);
      for (const Px of px) {
        const xx = (0, Zx.f)(JSON.stringify(Px.value));
        let px = Nx(ax.request, Px.list);
        ax.items.length > 0 && (wx + lx(px, Px, xx) > gx || px.length >= Ux) && (sx.push(ax), ax = {
          request: zx(),
          items: []
        }, wx = kx, px = Nx(ax.request, Px.list)), wx += lx(px, Px, xx), "domSegments" === Px.list && (ax.request.manifest.domSegments = px), px.push(Px.value), ax.items.push(Px)
      }
      return sx.push(ax), sx
    }

    function fx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px;
      return Fx(xx, function(xx) {
        var px;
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
        }))), ...(null !== (px = xx.manifest.domSegments) && void 0 !== px ? px : []).map((xx => ({
          list: "domSegments",
          value: xx
        })))]
      }(xx), px).map((xx => {
        let {
          request: px
        } = xx;
        return px
      }))
    }
  },
  43653: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    class Zx extends Error {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(xx), this.status = px, this.storageCode = gx
      }
    }
  },
  43624: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      e: () => Ux,
      h: () => bx,
      i: () => Fx,
      j: () => Zx
    });
    const Zx = "/index/replay/timeline",
      Px = 102400,
      Ux = 100,
      bx = 64,
      Fx = 32768
  },
  43619: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx,
      f: () => fx,
      j: () => Px,
      k: () => Ux,
      m: () => Zx,
      p: () => bx
    });
    const Zx = "/index/replay/segment-upload-url",
      Px = "/index/replay/manifest";
    const Ux = 65536;

    function bx(xx) {
      return {
        count: Math.ceil(xx.segmentDurationMs / xx.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * xx.bitrate / 8 * (xx.partDurationMs / 1e3)) + 32768
      }
    }
    const Fx = 24576,
      fx = (Math.ceil(Fx / 3), 432e5)
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);