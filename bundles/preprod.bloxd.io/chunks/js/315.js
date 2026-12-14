export const id = 315;
export const ids = [315];
export const modules = {
  41894: (pp, op, gp) => {
    gp.d(op, {
      d: () => Bp
    });
    var Zp = gp(6937);
    const Tp = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function zp(pp) {
      return new Promise(((op, gp) => {
        pp.onsuccess = () => {
          op(pp.result)
        }, pp.onerror = () => {
          gp(pp.error)
        }
      }))
    }

    function Op(pp) {
      return new Promise(((op, gp) => {
        pp.oncomplete = () => {
          op()
        }, pp.onerror = () => {
          gp(pp.error)
        }, pp.onabort = () => {
          var op;
          gp(null !== (op = pp.error) && void 0 !== op ? op : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function Dp(pp) {
      return IDBKeyRange.bound([pp], [pp, []])
    }

    function ap(pp, op) {
      return IDBKeyRange.bound([pp, op], [pp, op, []])
    }
    class Bp {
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
      putRecording(pp) {
        this.write(["recordings"], (op => {
          op.objectStore("recordings").put(pp)
        }))
      }
      putVideoSequence(pp, op, gp) {
        this.write(["recordings", "videoSequences"], (Zp => {
          Zp.objectStore("recordings").put(pp), Zp.objectStore("videoSequences").put({
            recordingId: pp.recordingId,
            segmentId: op,
            sequence: gp
          })
        }))
      }
      appendVideo(pp, op) {
        this.write(["videoHeaders", "videoChunks"], (gp => {
          gp.objectStore("videoHeaders").put(pp);
          const Zp = gp.objectStore("videoChunks");
          for (const pp of op) Zp.put(pp)
        }))
      }
      putVideoProgress(pp, op) {
        this.write(["videoProgress", "videoChunks"], (gp => {
          if (gp.objectStore("videoProgress").put(pp), op > 0) {
            const {
              recordingId: Zp,
              segmentId: Tp
            } = pp;
            gp.objectStore("videoChunks").delete(IDBKeyRange.bound([Zp, Tp, 0], [Zp, Tp, op], !1, !0))
          }
        }))
      }
      removeVideoChunks(pp, op) {
        this.write(["videoChunks"], (gp => {
          gp.objectStore("videoChunks").delete(ap(pp, op))
        }))
      }
      removeVideo(pp, op) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (gp => {
          gp.objectStore("videoHeaders").delete([pp, op]), gp.objectStore("videoChunks").delete(ap(pp, op)), gp.objectStore("videoSequences").delete([pp, op]), gp.objectStore("videoProgress").delete([pp, op])
        }))
      }
      putTelemetry(pp) {
        this.write(["telemetry"], (op => {
          op.objectStore("telemetry").put(pp)
        }))
      }
      removeTelemetry(pp, op) {
        this.write(["telemetry"], (gp => {
          gp.objectStore("telemetry").delete([pp, op])
        }))
      }
      putDom(pp) {
        this.write(["dom"], (op => {
          op.objectStore("dom").put(pp)
        }))
      }
      queueDom(pp, op, gp) {
        this.write(["recordings", "dom", "domTail"], (Zp => {
          Zp.objectStore("recordings").put(pp), Zp.objectStore("dom").put(op), Zp.objectStore("domTail").delete(ap(op.recordingId, gp))
        }), (Zp => {
          console.warn(`Session replay couldn't journal page recording chunk ${op.sequence}; a closing tab may lose it.`, Zp), this.write(["recordings", "domTail"], (Zp => {
            Zp.objectStore("recordings").put(pp), Zp.objectStore("domTail").delete(ap(op.recordingId, gp))
          }))
        }))
      }
      putDomTail(pp) {
        this.tailRecordings.add(pp.recordingId), this.write(["domTail"], (op => {
          op.objectStore("domTail").put(pp)
        }))
      }
      removeDomTail(pp, op) {
        this.write(["domTail"], (gp => {
          gp.objectStore("domTail").delete(ap(pp, op))
        }))
      }
      removeDom(pp, op) {
        this.write(["dom"], (gp => {
          gp.objectStore("dom").delete([pp, op])
        }))
      }
      putTimeline(pp) {
        this.write(["timeline"], (op => {
          op.objectStore("timeline").put(pp)
        }))
      }
      removeTimeline(pp, op) {
        0 !== op.length && this.write(["timeline"], (gp => {
          const Zp = gp.objectStore("timeline");
          for (const Tp of op) Zp.delete([pp, Tp])
        }))
      }
      async listRecordings() {
        const pp = await this.open();
        return await zp(pp.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(pp) {
        const op = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          gp = Dp(pp.recordingId),
          Zp = pp => zp(op.objectStore(pp).getAll(gp)),
          [Tp, Op, ap, Bp, Ip, lp, bp, jp] = await Promise.all([Zp("videoHeaders"), Zp("videoChunks"), Zp("videoSequences"), Zp("videoProgress"), Zp("telemetry"), Zp("dom"), Zp("domTail"), Zp("timeline")]);
        return {
          recording: pp,
          telemetry: Ip,
          dom: lp,
          domTails: bp,
          timeline: jp,
          video: Tp.map((pp => {
            var op, gp, Zp;
            return {
              header: pp,
              sequence: null !== (op = null === (gp = ap.find((op => op.segmentId === pp.segmentId))) || void 0 === gp ? void 0 : gp.sequence) && void 0 !== op ? op : null,
              progress: null !== (Zp = Bp.find((op => op.segmentId === pp.segmentId))) && void 0 !== Zp ? Zp : null,
              chunks: Op.filter((op => op.segmentId === pp.segmentId))
            }
          }))
        }
      }
      async deleteRecording(pp) {
        const op = (await this.open()).transaction([...Tp], "readwrite");
        op.objectStore("recordings").delete(pp);
        for (const gp of Tp.slice(1)) op.objectStore(gp).delete(Dp(pp));
        await Op(op)
      }
      async forgetSent(pp, op) {
        const gp = (await this.open()).transaction([...Tp], "readwrite"),
          {
            recordingId: Zp
          } = pp;
        gp.objectStore("recordings").put(pp);
        for (const Tp of op.videoSegmentIds) gp.objectStore("videoHeaders").delete([Zp, Tp]), gp.objectStore("videoChunks").delete(ap(Zp, Tp)), gp.objectStore("videoSequences").delete([Zp, Tp]), gp.objectStore("videoProgress").delete([Zp, Tp]);
        for (const Tp of op.telemetrySequences) gp.objectStore("telemetry").delete([Zp, Tp]);
        for (const Tp of op.domSequences) gp.objectStore("dom").delete([Zp, Tp]);
        for (const Tp of op.domTailChunks) gp.objectStore("domTail").delete(ap(Zp, Tp));
        for (const Tp of op.timelineUuids) gp.objectStore("timeline").delete([Zp, Tp]);
        await Op(gp)
      }
      write(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pp => {
          this.fail(pp)
        };
        if (this.failed) return;
        const Zp = Zp => {
          try {
            var Tp;
            const zp = Zp.transaction(pp, "readwrite");
            op(zp), null === (Tp = zp.commit) || void 0 === Tp || Tp.call(zp), Op(zp).catch(gp)
          } catch (zp) {
            gp(zp)
          }
        };
        null === this.db ? this.open().then(Zp, (pp => {
          this.fail(pp)
        })) : Zp(this.db)
      }
      fail(pp) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", pp), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const pp = pp => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", pp)
        };
        try {
          const op = this.db.transaction(["domTail"], "readwrite");
          for (const pp of this.tailRecordings) op.objectStore("domTail").delete(Dp(pp));
          Op(op).catch(pp)
        } catch (op) {
          pp(op)
        }
      }
      open() {
        return this.opening ??= new Promise(((pp, op) => {
          const gp = indexedDB.open(Zp.g, 5);
          gp.onupgradeneeded = pp => {
            const op = gp.result;
            pp.oldVersion < 1 && (op.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), op.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), op.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), op.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), op.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), pp.oldVersion < 2 && op.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), pp.oldVersion < 3 && op.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), pp.oldVersion < 4 && op.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), op.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let Tp = !1;
          gp.onblocked = () => {
            Tp = !0, op(new Error("An older tab holds the upload journal at an earlier version"))
          }, gp.onsuccess = () => {
            Tp ? gp.result.close() : (this.db = gp.result, this.db.onversionchange = () => {
              var pp;
              this.dropTails(), null === (pp = this.db) || void 0 === pp || pp.close(), this.db = null, this.opening = null
            }, pp(gp.result))
          }, gp.onerror = () => {
            op(gp.error)
          }
        })), this.opening
      }
    }
  },
  41859: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      f: () => zp,
      i: () => Dp
    });
    var Zp = gp(41849);
    const Tp = new TextEncoder;

    function zp(pp, op) {
      return new Blob([Tp.encode(`${JSON.stringify(pp)}\n`), op], {
        type: "text/plain"
      })
    }
    class Op {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = pp, this.relay = op, this.nowMs = gp, this.refused = !1, this.skipUntilMs = 0
      }
      async send(pp, op, gp, Tp, Op) {
        if (this.goesDirect(op, gp)) return null;
        const Dp = zp({
            token: this.token,
            contentType: gp,
            target: pp
          }, op),
          ap = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Dp,
            signal: Tp
          };
        let Bp;
        try {
          const pp = op.byteLength <= Zp.b ? await Zp.f.fetch(this.relay.url, ap, Dp.size, gp) : await fetch(this.relay.url, ap);
          if (!pp.ok) throw new Error(`HTTP ${pp.status}`);
          if (Bp = await pp.json(), "refused" !== Bp.outcome && ("forwarded" !== Bp.outcome || !Number.isInteger(Bp.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Bp)}`)
        } catch (Ip) {
          if (!0 === (null === Op || void 0 === Op ? void 0 : Op.aborted)) throw Ip;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Ip), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === Bp.outcome ? (console.info(`Session replay's part joiner refused to relay (${Bp.reason}); uploading straight to storage.`), this.refused = !0, null) : Bp.status
      }
      beacon(pp, op, gp, Zp) {
        if (this.goesDirect(op, gp)) return null;
        const Tp = zp({
          token: this.token,
          contentType: gp,
          target: pp
        }, op);
        return Zp.sendUploadBeacon(this.relay.url, Tp, Tp.size)
      }
      goesDirect(pp, op) {
        return this.refused || this.nowMs() < this.skipUntilMs || pp.byteLength > this.relay.maxBytes || "video/mp4" === op
      }
    }

    function Dp(pp) {
      return void 0 === (null === pp || void 0 === pp ? void 0 : pp.relay) ? null : new Op(pp.token, pp.relay)
    }
    class ap {
      constructor() {
        this.relays = new Map
      }
      for (pp) {
        let op = this.relays.get(pp.recordingId);
        return void 0 === op && (op = Dp(pp.partJoiner), this.relays.set(pp.recordingId, op)), op
      }
    }
  },
  41867: (pp, op, gp) => {
    gp.d(op, {
      e: () => qp,
      i: () => jp,
      j: () => ap
    });
    var Zp = gp(41849),
      Tp = gp(1549),
      zp = gp(41861);
    const Op = 1024;

    function Dp(pp) {
      return 6e4 + Math.ceil(pp / 16384 * 1e3)
    }

    function ap(pp, op, gp) {
      const Tp = new FormData;
      let zp = op.byteLength + Op;
      for (const [Op, Dp] of Object.entries(pp.fields)) Tp.append(Op, Dp), zp += (0, Zp.g)(Op) + (0, Zp.g)(Dp);
      return Tp.append("file", new Blob([op], {
        type: gp
      })), {
        form: Tp,
        byteLength: zp
      }
    }

    function Bp(pp, op, gp) {
      return new zp.d(`Segment ${pp} failed with ${op}${null===gp?"":` (${gp})`}`, op, gp)
    }

    function Ip(pp) {
      if (pp < 200 || pp > 299) throw Bp("POST", pp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function lp(pp, op) {
      if ((pp < 200 || pp > 299) && (!op || 412 !== pp)) throw Bp("PUT", pp, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function bp(pp) {
      var op, gp;
      if (pp.ok) return null;
      let Zp;
      try {
        Zp = await pp.text()
      } catch (Tp) {
        return console.warn("Session replay couldn't read storage's error answer", Tp), null
      }
      return null !== (op = null === (gp = /<Code>([^<]+)<\/Code>/.exec(Zp)) || void 0 === gp ? void 0 : gp[1]) && void 0 !== op ? op : null
    }
    class jp {
      constructor(pp) {
        var op;
        let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = pp, this.deadline = void 0, this.relay = void 0, this.deadline = gp.deadline, this.relay = null !== (op = gp.relay) && void 0 !== op ? op : null
      }
      requestPutUrl(pp) {
        return this.presign(pp)
      }
      requestPostTargets(pp) {
        return this.presign(pp)
      }
      async presign(pp) {
        const op = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(pp),
          signal: this.signal(6e4)
        });
        if (!op.ok) throw new zp.d(`Segment presign failed with ${op.status}`, op.status);
        return await op.json()
      }
      async put(pp, op, gp, Tp) {
        const zp = await this.sendThroughRelay({
          method: "PUT",
          url: pp,
          ifNoneMatch: Tp
        }, op, gp);
        if (null !== zp) return void lp(zp, Tp);
        const Op = {
            method: "PUT",
            headers: {
              "Content-Type": gp,
              ...Tp ? {
                "If-None-Match": "*"
              } : {}
            },
            body: op,
            signal: this.signal(Dp(op.byteLength))
          },
          ap = op.byteLength <= Zp.b ? await Zp.f.fetch(pp, Op, op.byteLength, gp) : await fetch(pp, Op);
        lp(ap.status, Tp, await bp(ap))
      }
      async post(pp, op, gp) {
        const Tp = await this.sendThroughRelay({
          method: "POST",
          url: pp.url,
          fields: pp.fields
        }, op, gp);
        if (null !== Tp) return void Ip(Tp);
        const {
          form: zp,
          byteLength: Op
        } = ap(pp, op, gp), Bp = {
          method: "POST",
          body: zp,
          signal: this.signal(Dp(Op))
        }, lp = Op <= Zp.b ? await Zp.f.fetch(pp.url, Bp, Op, gp) : await fetch(pp.url, Bp);
        Ip(lp.status, await bp(lp))
      }
      async sendThroughRelay(pp, op, gp) {
        return null === this.relay ? null : await this.relay.send(pp, op, gp, this.signal(Dp(op.byteLength)), this.deadline)
      }
      signal(pp) {
        const op = (0, Tp.u)(pp);
        return void 0 === this.deadline ? op : (0, Tp.o)([this.deadline, op])
      }
    }
    class qp {
      async requestPutUrl(pp) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(pp) {
        return {
          targets: Array.from({
            length: pp.parts.count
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
  41820: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op
    });
    var Zp = gp(40553),
      Tp = gp.n(Zp);

    function zp() {
      return Tp()('(()=>{var pp={14:(pp,op,gp)=>{function Zp(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Tp(pp){return pp instanceof Uint8Array&&(!Zp()||!Buffer.isBuffer(pp))}function zp(pp){return pp instanceof ArrayBuffer}function Op(pp){return!!Zp()&&Buffer.isBuffer(pp)}var Dp=gp(21).c,ap=gp(26).e,Bp="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";op.d=function(pp){if(!Tp(pp)&&!zp(pp)&&!Op(pp))throw new TypeError(Bp);var op=!1,gp=!1;Tp(pp)?op=!0:zp(pp)&&(gp=!0,pp=new Uint8Array(pp));var Zp,Dp,Ip,lp=new ap(pp),bp=lp.maxCompressedLength();if(op?(Zp=new Uint8Array(bp),Ip=lp.compressToBuffer(Zp)):gp?(Zp=new ArrayBuffer(bp),Dp=new Uint8Array(Zp),Ip=lp.compressToBuffer(Dp)):(Zp=Buffer.alloc(bp),Ip=lp.compressToBuffer(Zp)),!Zp.slice){var jp=new Uint8Array(Array.prototype.slice.call(Zp,0,Ip));if(op)return jp;if(gp)return jp.buffer;throw new Error("Not implemented")}return Zp.slice(0,Ip)}},26:(pp,op)=>{var gp=new Array(15);function Zp(pp,op){return 506832829*pp>>>op}function Tp(pp,op){return pp[op]+(pp[op+1]<<8)+(pp[op+2]<<16)+(pp[op+3]<<24)}function zp(pp,op,gp){return pp[op]===pp[gp]&&pp[op+1]===pp[gp+1]&&pp[op+2]===pp[gp+2]&&pp[op+3]===pp[gp+3]}function Op(pp,op,gp,Zp,Tp){return gp<=60?(Zp[Tp]=gp-1<<2,Tp+=1):gp<256?(Zp[Tp]=240,Zp[Tp+1]=gp-1,Tp+=2):(Zp[Tp]=244,Zp[Tp+1]=gp-1&255,Zp[Tp+2]=gp-1>>>8,Tp+=3),function(pp,op,gp,Zp,Tp){var zp;for(zp=0;zp<Tp;zp++)gp[Zp+zp]=pp[op+zp]}(pp,op,Zp,Tp,gp),Tp+gp}function Dp(pp,op,gp,Zp){return Zp<12&&gp<2048?(pp[op]=1+(Zp-4<<2)+(gp>>>8<<5),pp[op+1]=255&gp,op+2):(pp[op]=2+(Zp-1<<2),pp[op+1]=255&gp,pp[op+2]=gp>>>8,op+3)}function ap(pp,op,gp,Zp){for(;Zp>=68;)op=Dp(pp,op,gp,64),Zp-=64;return Zp>64&&(op=Dp(pp,op,gp,60),Zp-=60),Dp(pp,op,gp,Zp)}function Bp(pp,op,Dp,Bp,Ip){for(var lp=1;1<<lp<=Dp&&lp<=14;)lp+=1;var bp=32-(lp-=1);"undefined"===typeof gp[lp]&&(gp[lp]=new Uint16Array(1<<lp));var jp,qp=gp[lp];for(jp=0;jp<qp.length;jp++)qp[jp]=0;var Cp,ip,Up,rp,dp,Vp,vp,Sp,Rp,Fp,Ap=op+Dp,yp=op,sp=op,Jp=!0;if(Dp>=15)for(Cp=Ap-15,Up=Zp(Tp(pp,op+=1),bp);Jp;){Vp=32,rp=op;do{if(ip=Up,vp=Vp>>>5,Vp+=1,rp=(op=rp)+vp,op>Cp){Jp=!1;break}Up=Zp(Tp(pp,rp),bp),dp=yp+qp[ip],qp[ip]=op-yp}while(!zp(pp,op,dp));if(!Jp)break;Ip=Op(pp,sp,op-sp,Bp,Ip);do{for(Sp=op,Rp=4;op+Rp<Ap&&pp[op+Rp]===pp[dp+Rp];)Rp+=1;if(op+=Rp,Ip=ap(Bp,Ip,Sp-dp,Rp),sp=op,op>=Cp){Jp=!1;break}qp[Zp(Tp(pp,op-1),bp)]=op-1-yp,dp=yp+qp[Fp=Zp(Tp(pp,op),bp)],qp[Fp]=op-yp}while(zp(pp,op,dp));if(!Jp)break;Up=Zp(Tp(pp,op+=1),bp)}return sp<Ap&&(Ip=Op(pp,sp,Ap-sp,Bp,Ip)),Ip}function Ip(pp){this.array=pp}Ip.prototype.maxCompressedLength=function(){var pp=this.array.length;return 32+pp+Math.floor(pp/6)},Ip.prototype.compressToBuffer=function(pp){var op,gp=this.array,Zp=gp.length,Tp=0,zp=0;for(zp=function(pp,op,gp){do{op[gp]=127&pp,(pp>>>=7)>0&&(op[gp]+=128),gp+=1}while(pp>0);return gp}(Zp,pp,zp);Tp<Zp;)zp=Bp(gp,Tp,op=Math.min(Zp-Tp,65536),pp,zp),Tp+=op;return zp},op.e=Ip},21:(pp,op)=>{var gp=[0,255,65535,16777215,4294967295];function Zp(pp,op,gp,Zp,Tp){var zp;for(zp=0;zp<Tp;zp++)gp[Zp+zp]=pp[op+zp]}function Tp(pp,op,gp,Zp){var Tp;for(Tp=0;Tp<Zp;Tp++)pp[op+Tp]=pp[op-gp+Tp]}function zp(pp){this.array=pp,this.pos=0}zp.prototype.readUncompressedLength=function(){for(var pp,op,gp=0,Zp=0;Zp<32&&this.pos<this.array.length;){if(pp=this.array[this.pos],this.pos+=1,(op=127&pp)<<Zp>>>Zp!==op)return-1;if(gp|=op<<Zp,pp<128)return gp;Zp+=7}return-1},zp.prototype.uncompressToBuffer=function(pp){for(var op,zp,Op,Dp,ap=this.array,Bp=ap.length,Ip=this.pos,lp=0;Ip<ap.length;)if(op=ap[Ip],Ip+=1,0===(3&op)){if((zp=1+(op>>>2))>60){if(Ip+3>=Bp)return!1;Op=zp-60,zp=1+((zp=ap[Ip]+(ap[Ip+1]<<8)+(ap[Ip+2]<<16)+(ap[Ip+3]<<24))&gp[Op]),Ip+=Op}if(Ip+zp>Bp)return!1;Zp(ap,Ip,pp,lp,zp),Ip+=zp,lp+=zp}else{switch(3&op){case 1:zp=4+(op>>>2&7),Dp=ap[Ip]+(op>>>5<<8),Ip+=1;break;case 2:if(Ip+1>=Bp)return!1;zp=1+(op>>>2),Dp=ap[Ip]+(ap[Ip+1]<<8),Ip+=2;break;case 3:if(Ip+3>=Bp)return!1;zp=1+(op>>>2),Dp=ap[Ip]+(ap[Ip+1]<<8)+(ap[Ip+2]<<16)+(ap[Ip+3]<<24),Ip+=4}if(0===Dp||Dp>lp)return!1;Tp(pp,lp,Dp,zp),lp+=zp}return!0},op.c=zp}},op={};var gp=function gp(Zp){var Tp=op[Zp];if(void 0!==Tp)return Tp.exports;var zp=op[Zp]={exports:{}};return pp[Zp](zp,zp.exports,gp),zp.exports}(14);function Zp(pp){const op=(new TextEncoder).encode(pp);return{bytes:(0,gp.d)(op),inflatedBytes:op.byteLength}}const Tp=self;self.onmessage=pp=>{const{id:op,text:gp}=pp.data,zp={id:op,...Zp(gp)};Tp.postMessage(zp,[zp.bytes.buffer])}})();', "Worker", void 0, gp.p + "replayDomChunk.worker.6981fd91.worker.js")
    }
    class Op {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = pp, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(pp) {
        return new Promise(((op, gp) => {
          var Zp;
          const Tp = null !== (Zp = this.worker) && void 0 !== Zp ? Zp : this.start();
          if (null === Tp) return void gp(this.failure);
          const zp = this.nextId++;
          this.waiting.set(zp, {
            resolve: op,
            reject: gp
          });
          const Op = {
            id: zp,
            text: pp
          };
          Tp.postMessage(Op), this.watchdog ??= this.startWatchdog()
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
          this.worker = new zp
        } catch (pp) {
          return this.broke(`didn't start: ${String(pp)}`), null
        }
        return this.worker.onmessage = pp => {
          const {
            id: op,
            bytes: gp,
            inflatedBytes: Zp
          } = pp.data, Tp = this.waiting.get(op);
          this.waiting.delete(op), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Tp || void 0 === Tp || Tp.resolve({
            bytes: gp,
            inflatedBytes: Zp
          })
        }, this.worker.onerror = pp => {
          this.broke(pp.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const pp = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - pp > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(pp) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${pp}`), this.fail(new Error(`page recording worker failed: ${pp}`))
      }
      fail(pp) {
        var op;
        this.failure ??= pp, this.stopWatchdog(), null === (op = this.worker) || void 0 === op || op.terminate(), this.worker = null;
        for (const {
            reject: gp
          }
          of this.waiting.values()) gp(pp);
        this.waiting.clear()
      }
    }
  },
  41799: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp
    });
    var Zp = gp(41808);

    function Tp(pp) {
      const op = (new TextEncoder).encode(pp);
      return {
        bytes: (0, Zp.b)(op),
        inflatedBytes: op.byteLength
      }
    }
  },
  41825: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp
    });
    const Zp = 20;
    let Tp = Date.now() - performance.now();

    function zp() {
      const pp = performance.now(),
        op = Date.now();
      return Math.abs(op - (pp + Tp)) > Zp && (Tp = op - pp), pp + Tp
    }
  },
  41833: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op
    });
    var Zp = gp(41837),
      Tp = gp(41845),
      zp = gp(1531);

    function Op() {
      return {
        segmentUploadUrl: `${zp.clientSideServerUrls.indexUrl}${Zp.m}`,
        manifestUrl: `${zp.clientSideServerUrls.indexUrl}${Zp.i}`,
        timeline: {
          url: `${zp.clientSideServerUrls.indexUrl}${Tp.q}`,
          maxEvents: Tp.g,
          maxBodyBytes: Tp.c
        }
      }
    }
  },
  41849: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp,
      f: () => Op,
      g: () => zp
    });
    var Zp = gp(2225);
    const Tp = 32768;

    function zp(pp) {
      return (new TextEncoder).encode(pp).byteLength
    }
    const Op = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(pp, op, gp, Tp, zp) {
        if (this.inFlightBytes + gp > 49152) return await fetch(pp, op);
        this.inFlightBytes += gp, this.countLabel(Tp, 1), null === zp || void 0 === zp || zp(!0);
        const Op = () => {
          this.inFlightBytes -= gp, this.countLabel(Tp, -1)
        };
        let Dp;
        try {
          Dp = await fetch(pp, {
            ...op,
            keepalive: !0
          })
        } catch (Bp) {
          var ap;
          if (Op(), null !== (ap = op.signal) && void 0 !== ap && ap.aborted || (0, Zp.b)()) throw Bp;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Bp), null === zp || void 0 === zp || zp(!1), await fetch(pp, op)
        }
        return Op(), Dp
      }
      isInFlight(pp) {
        var op;
        return (null !== (op = this.inFlightLabels.get(pp)) && void 0 !== op ? op : 0) > 0
      }
      sendBeacon(pp, op) {
        const gp = zp(op);
        return !(this.inFlightBytes + gp > 57344) && this.beaconSent(navigator.sendBeacon(pp, new Blob([op], {
          type: "text/plain"
        })), gp)
      }
      sendUploadBeacon(pp, op, gp) {
        return !(this.inFlightBytes + gp > 40960) && this.beaconSent(navigator.sendBeacon(pp, op), gp)
      }
      countLabel(pp, op) {
        var gp;
        void 0 !== pp && this.inFlightLabels.set(pp, (null !== (gp = this.inFlightLabels.get(pp)) && void 0 !== gp ? gp : 0) + op)
      }
      beaconSent(pp, op) {
        return pp && (this.inFlightBytes += op, setTimeout((() => {
          this.inFlightBytes -= op
        }), 1e4)), pp
      }
    }
  },
  41851: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op
    });
    var Zp = gp(41849),
      Tp = gp(1549);
    const zp = 6e4;
    async function Op(pp, op) {
      const gp = JSON.stringify(op);
      try {
        const op = await Zp.f.fetch(pp, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: gp,
          signal: (0, Tp.u)(zp)
        }, (0, Zp.g)(gp));
        return await async function(pp) {
          if (!pp.ok) return 413 === pp.status ? "refused" : "retryLater";
          const op = await pp.json();
          return "rejected" in op ? (console.warn(`Session replay manifest refused: ${op.reason}`), op.retryable ? "retryLater" : "refused") : "uploaded"
        }(op)
      } catch (Op) {
        return console.warn("Session replay manifest upload failed.", Op), "retryLater"
      }
    }
  },
  41854: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp,
      c: () => ap
    });
    var Zp = gp(41849);
    const Tp = 16384,
      zp = 100,
      Op = (0, Zp.g)(',"domSegments":[]');

    function Dp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Tp;
      const {
        domSegments: Dp,
        ...ap
      } = pp.manifest, Bp = () => ({
        ...pp,
        manifest: {
          ...ap,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Ip = (0, Zp.g)(JSON.stringify(Bp())), lp = [];
      let bp = {
          request: Bp(),
          items: []
        },
        jp = Ip;
      const qp = (pp, op) => {
          var gp;
          return "domSegments" === op ? null !== (gp = pp.manifest.domSegments) && void 0 !== gp ? gp : [] : "creatorGrants" === op ? pp.creatorGrants : pp.manifest[op]
        },
        Cp = (pp, op, gp) => gp + (pp.length > 0 ? 1 : "domSegments" === op.list ? Op : 0);
      for (const Tp of op) {
        const pp = (0, Zp.g)(JSON.stringify(Tp.value));
        let op = qp(bp.request, Tp.list);
        bp.items.length > 0 && (jp + Cp(op, Tp, pp) > gp || op.length >= zp) && (lp.push(bp), bp = {
          request: Bp(),
          items: []
        }, jp = Ip, op = qp(bp.request, Tp.list)), jp += Cp(op, Tp, pp), "domSegments" === Tp.list && (bp.request.manifest.domSegments = op), op.push(Tp.value), bp.items.push(Tp)
      }
      return lp.push(bp), lp
    }

    function ap(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tp;
      return Dp(pp, function(pp) {
        var op;
        return [...pp.creatorGrants.map((pp => ({
          list: "creatorGrants",
          value: pp
        }))), ...pp.manifest.games.map((pp => ({
          list: "games",
          value: pp
        }))), ...pp.manifest.videoSegments.map((pp => ({
          list: "videoSegments",
          value: pp
        }))), ...pp.manifest.telemetrySegments.map((pp => ({
          list: "telemetrySegments",
          value: pp
        }))), ...(null !== (op = pp.manifest.domSegments) && void 0 !== op ? op : []).map((pp => ({
          list: "domSegments",
          value: pp
        })))]
      }(pp), op).map((pp => {
        let {
          request: op
        } = pp;
        return op
      }))
    }
  },
  41861: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp
    });
    class Zp extends Error {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(pp), this.status = op, this.storageCode = gp
      }
    }
  },
  41845: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      g: () => zp,
      k: () => Op,
      m: () => Dp,
      q: () => Zp
    });
    const Zp = "/index/replay/timeline",
      Tp = 102400,
      zp = 100,
      Op = 64,
      Dp = 32768
  },
  41837: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      f: () => ap,
      i: () => Tp,
      k: () => zp,
      m: () => Zp,
      p: () => Op
    });
    const Zp = "/index/replay/segment-upload-url",
      Tp = "/index/replay/manifest";
    const zp = 65536;

    function Op(pp) {
      return {
        count: Math.ceil(pp.segmentDurationMs / pp.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * pp.bitrate / 8 * (pp.partDurationMs / 1e3)) + 32768
      }
    }
    const Dp = 24576,
      ap = (Math.ceil(Dp / 3), 432e5)
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);