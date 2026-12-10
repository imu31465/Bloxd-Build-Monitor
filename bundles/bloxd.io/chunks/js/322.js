export const id = 322;
export const ids = [322];
export const modules = {
  44026: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => os
    });
    var us = Gs(6575);
    const ns = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function cs(ss) {
      return new Promise(((ws, Gs) => {
        ss.onsuccess = () => {
          ws(ss.result)
        }, ss.onerror = () => {
          Gs(ss.error)
        }
      }))
    }

    function Es(ss) {
      return new Promise(((ws, Gs) => {
        ss.oncomplete = () => {
          ws()
        }, ss.onerror = () => {
          Gs(ss.error)
        }, ss.onabort = () => {
          var ws;
          Gs(null !== (ws = ss.error) && void 0 !== ws ? ws : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function Ks(ss) {
      return IDBKeyRange.bound([ss], [ss, []])
    }

    function bs(ss, ws) {
      return IDBKeyRange.bound([ss, ws], [ss, ws, []])
    }
    class os {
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
      putRecording(ss) {
        this.write(["recordings"], (ws => {
          ws.objectStore("recordings").put(ss)
        }))
      }
      putVideoSequence(ss, ws, Gs) {
        this.write(["recordings", "videoSequences"], (us => {
          us.objectStore("recordings").put(ss), us.objectStore("videoSequences").put({
            recordingId: ss.recordingId,
            segmentId: ws,
            sequence: Gs
          })
        }))
      }
      appendVideo(ss, ws) {
        this.write(["videoHeaders", "videoChunks"], (Gs => {
          Gs.objectStore("videoHeaders").put(ss);
          const us = Gs.objectStore("videoChunks");
          for (const ss of ws) us.put(ss)
        }))
      }
      putVideoProgress(ss, ws) {
        this.write(["videoProgress", "videoChunks"], (Gs => {
          if (Gs.objectStore("videoProgress").put(ss), ws > 0) {
            const {
              recordingId: us,
              segmentId: ns
            } = ss;
            Gs.objectStore("videoChunks").delete(IDBKeyRange.bound([us, ns, 0], [us, ns, ws], !1, !0))
          }
        }))
      }
      removeVideoChunks(ss, ws) {
        this.write(["videoChunks"], (Gs => {
          Gs.objectStore("videoChunks").delete(bs(ss, ws))
        }))
      }
      removeVideo(ss, ws) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Gs => {
          Gs.objectStore("videoHeaders").delete([ss, ws]), Gs.objectStore("videoChunks").delete(bs(ss, ws)), Gs.objectStore("videoSequences").delete([ss, ws]), Gs.objectStore("videoProgress").delete([ss, ws])
        }))
      }
      putTelemetry(ss) {
        this.write(["telemetry"], (ws => {
          ws.objectStore("telemetry").put(ss)
        }))
      }
      removeTelemetry(ss, ws) {
        this.write(["telemetry"], (Gs => {
          Gs.objectStore("telemetry").delete([ss, ws])
        }))
      }
      putDom(ss) {
        this.write(["dom"], (ws => {
          ws.objectStore("dom").put(ss)
        }))
      }
      queueDom(ss, ws, Gs) {
        this.write(["recordings", "dom", "domTail"], (us => {
          us.objectStore("recordings").put(ss), us.objectStore("dom").put(ws), us.objectStore("domTail").delete(bs(ws.recordingId, Gs))
        }), (us => {
          console.warn(`Session replay couldn't journal page recording chunk ${ws.sequence}; a closing tab may lose it.`, us), this.write(["recordings", "domTail"], (us => {
            us.objectStore("recordings").put(ss), us.objectStore("domTail").delete(bs(ws.recordingId, Gs))
          }))
        }))
      }
      putDomTail(ss) {
        this.tailRecordings.add(ss.recordingId), this.write(["domTail"], (ws => {
          ws.objectStore("domTail").put(ss)
        }))
      }
      removeDomTail(ss, ws) {
        this.write(["domTail"], (Gs => {
          Gs.objectStore("domTail").delete(bs(ss, ws))
        }))
      }
      removeDom(ss, ws) {
        this.write(["dom"], (Gs => {
          Gs.objectStore("dom").delete([ss, ws])
        }))
      }
      putTimeline(ss) {
        this.write(["timeline"], (ws => {
          ws.objectStore("timeline").put(ss)
        }))
      }
      removeTimeline(ss, ws) {
        0 !== ws.length && this.write(["timeline"], (Gs => {
          const us = Gs.objectStore("timeline");
          for (const ns of ws) us.delete([ss, ns])
        }))
      }
      async listRecordings() {
        const ss = await this.open();
        return await cs(ss.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(ss) {
        const ws = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          Gs = Ks(ss.recordingId),
          us = ss => cs(ws.objectStore(ss).getAll(Gs)),
          [ns, Es, bs, os, Zs, Us, Ps, xs] = await Promise.all([us("videoHeaders"), us("videoChunks"), us("videoSequences"), us("videoProgress"), us("telemetry"), us("dom"), us("domTail"), us("timeline")]);
        return {
          recording: ss,
          telemetry: Zs,
          dom: Us,
          domTails: Ps,
          timeline: xs,
          video: ns.map((ss => {
            var ws, Gs, us;
            return {
              header: ss,
              sequence: null !== (ws = null === (Gs = bs.find((ws => ws.segmentId === ss.segmentId))) || void 0 === Gs ? void 0 : Gs.sequence) && void 0 !== ws ? ws : null,
              progress: null !== (us = os.find((ws => ws.segmentId === ss.segmentId))) && void 0 !== us ? us : null,
              chunks: Es.filter((ws => ws.segmentId === ss.segmentId))
            }
          }))
        }
      }
      async deleteRecording(ss) {
        const ws = (await this.open()).transaction([...ns], "readwrite");
        ws.objectStore("recordings").delete(ss);
        for (const Gs of ns.slice(1)) ws.objectStore(Gs).delete(Ks(ss));
        await Es(ws)
      }
      async forgetSent(ss, ws) {
        const Gs = (await this.open()).transaction([...ns], "readwrite"),
          {
            recordingId: us
          } = ss;
        Gs.objectStore("recordings").put(ss);
        for (const ns of ws.videoSegmentIds) Gs.objectStore("videoHeaders").delete([us, ns]), Gs.objectStore("videoChunks").delete(bs(us, ns)), Gs.objectStore("videoSequences").delete([us, ns]), Gs.objectStore("videoProgress").delete([us, ns]);
        for (const ns of ws.telemetrySequences) Gs.objectStore("telemetry").delete([us, ns]);
        for (const ns of ws.domSequences) Gs.objectStore("dom").delete([us, ns]);
        for (const ns of ws.domTailChunks) Gs.objectStore("domTail").delete(bs(us, ns));
        for (const ns of ws.timelineUuids) Gs.objectStore("timeline").delete([us, ns]);
        await Es(Gs)
      }
      write(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss => {
          this.fail(ss)
        };
        if (this.failed) return;
        const us = us => {
          try {
            var ns;
            const cs = us.transaction(ss, "readwrite");
            ws(cs), null === (ns = cs.commit) || void 0 === ns || ns.call(cs), Es(cs).catch(Gs)
          } catch (cs) {
            Gs(cs)
          }
        };
        null === this.db ? this.open().then(us, (ss => {
          this.fail(ss)
        })) : us(this.db)
      }
      fail(ss) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", ss), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const ss = ss => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", ss)
        };
        try {
          const ws = this.db.transaction(["domTail"], "readwrite");
          for (const ss of this.tailRecordings) ws.objectStore("domTail").delete(Ks(ss));
          Es(ws).catch(ss)
        } catch (ws) {
          ss(ws)
        }
      }
      open() {
        return this.opening ??= new Promise(((ss, ws) => {
          const Gs = indexedDB.open(us.l, 5);
          Gs.onupgradeneeded = ss => {
            const ws = Gs.result;
            ss.oldVersion < 1 && (ws.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), ws.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), ws.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), ws.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), ws.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), ss.oldVersion < 2 && ws.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), ss.oldVersion < 3 && ws.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), ss.oldVersion < 4 && ws.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), ws.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let ns = !1;
          Gs.onblocked = () => {
            ns = !0, ws(new Error("An older tab holds the upload journal at an earlier version"))
          }, Gs.onsuccess = () => {
            ns ? Gs.result.close() : (this.db = Gs.result, this.db.onversionchange = () => {
              var ss;
              this.dropTails(), null === (ss = this.db) || void 0 === ss || ss.close(), this.db = null, this.opening = null
            }, ss(Gs.result))
          }, Gs.onerror = () => {
            ws(Gs.error)
          }
        })), this.opening
      }
    }
  },
  43990: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs,
      f: () => cs,
      h: () => Ks
    });
    var us = Gs(43970);
    const ns = new TextEncoder;

    function cs(ss, ws) {
      return new Blob([ns.encode(`${JSON.stringify(ss)}\n`), ws], {
        type: "text/plain"
      })
    }
    class Es {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = ss, this.relay = ws, this.nowMs = Gs, this.refused = !1, this.skipUntilMs = 0
      }
      async send(ss, ws, Gs, ns, Es) {
        if (this.goesDirect(ws, Gs)) return null;
        const Ks = cs({
            token: this.token,
            contentType: Gs,
            target: ss
          }, ws),
          bs = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Ks,
            signal: ns
          };
        let os;
        try {
          const ss = ws.byteLength <= us.b ? await us.d.fetch(this.relay.url, bs, Ks.size, Gs) : await fetch(this.relay.url, bs);
          if (!ss.ok) throw new Error(`HTTP ${ss.status}`);
          if (os = await ss.json(), "refused" !== os.outcome && ("forwarded" !== os.outcome || !Number.isInteger(os.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(os)}`)
        } catch (Zs) {
          if (!0 === (null === Es || void 0 === Es ? void 0 : Es.aborted)) throw Zs;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Zs), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === os.outcome ? (console.info(`Session replay's part joiner refused to relay (${os.reason}); uploading straight to storage.`), this.refused = !0, null) : os.status
      }
      beacon(ss, ws, Gs, us) {
        if (this.goesDirect(ws, Gs)) return null;
        const ns = cs({
          token: this.token,
          contentType: Gs,
          target: ss
        }, ws);
        return us.sendUploadBeacon(this.relay.url, ns, ns.size)
      }
      goesDirect(ss, ws) {
        return this.refused || this.nowMs() < this.skipUntilMs || ss.byteLength > this.relay.maxBytes || "video/mp4" === ws
      }
    }

    function Ks(ss) {
      return void 0 === (null === ss || void 0 === ss ? void 0 : ss.relay) ? null : new Es(ss.token, ss.relay)
    }
    class bs {
      constructor() {
        this.relays = new Map
      }
      for (ss) {
        let ws = this.relays.get(ss.recordingId);
        return void 0 === ws && (ws = Ks(ss.partJoiner), this.relays.set(ss.recordingId, ws)), ws
      }
    }
  },
  44001: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => qs,
      f: () => xs,
      j: () => bs
    });
    var us = Gs(43970),
      ns = Gs(1412),
      cs = Gs(43998);
    const Es = 1024;

    function Ks(ss) {
      return 6e4 + Math.ceil(ss / 16384 * 1e3)
    }

    function bs(ss, ws, Gs) {
      const ns = new FormData;
      let cs = ws.byteLength + Es;
      for (const [Es, Ks] of Object.entries(ss.fields)) ns.append(Es, Ks), cs += (0, us.e)(Es) + (0, us.e)(Ks);
      return ns.append("file", new Blob([ws], {
        type: Gs
      })), {
        form: ns,
        byteLength: cs
      }
    }

    function os(ss, ws, Gs) {
      return new cs.d(`Segment ${ss} failed with ${ws}${null===Gs?"":` (${Gs})`}`, ws, Gs)
    }

    function Zs(ss) {
      if (ss < 200 || ss > 299) throw os("POST", ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Us(ss, ws) {
      if ((ss < 200 || ss > 299) && (!ws || 412 !== ss)) throw os("PUT", ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function Ps(ss) {
      var ws, Gs;
      if (ss.ok) return null;
      let us;
      try {
        us = await ss.text()
      } catch (ns) {
        return console.warn("Session replay couldn't read storage's error answer", ns), null
      }
      return null !== (ws = null === (Gs = /<Code>([^<]+)<\/Code>/.exec(us)) || void 0 === Gs ? void 0 : Gs[1]) && void 0 !== ws ? ws : null
    }
    class xs {
      constructor(ss) {
        var ws;
        let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = ss, this.deadline = void 0, this.relay = void 0, this.deadline = Gs.deadline, this.relay = null !== (ws = Gs.relay) && void 0 !== ws ? ws : null
      }
      requestPutUrl(ss) {
        return this.presign(ss)
      }
      requestPostTargets(ss) {
        return this.presign(ss)
      }
      async presign(ss) {
        const ws = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(ss),
          signal: this.signal(6e4)
        });
        if (!ws.ok) throw new cs.d(`Segment presign failed with ${ws.status}`, ws.status);
        return await ws.json()
      }
      async put(ss, ws, Gs, ns) {
        const cs = await this.sendThroughRelay({
          method: "PUT",
          url: ss,
          ifNoneMatch: ns
        }, ws, Gs);
        if (null !== cs) return void Us(cs, ns);
        const Es = {
            method: "PUT",
            headers: {
              "Content-Type": Gs,
              ...ns ? {
                "If-None-Match": "*"
              } : {}
            },
            body: ws,
            signal: this.signal(Ks(ws.byteLength))
          },
          bs = ws.byteLength <= us.b ? await us.d.fetch(ss, Es, ws.byteLength, Gs) : await fetch(ss, Es);
        Us(bs.status, ns, await Ps(bs))
      }
      async post(ss, ws, Gs) {
        const ns = await this.sendThroughRelay({
          method: "POST",
          url: ss.url,
          fields: ss.fields
        }, ws, Gs);
        if (null !== ns) return void Zs(ns);
        const {
          form: cs,
          byteLength: Es
        } = bs(ss, ws, Gs), os = {
          method: "POST",
          body: cs,
          signal: this.signal(Ks(Es))
        }, Us = Es <= us.b ? await us.d.fetch(ss.url, os, Es, Gs) : await fetch(ss.url, os);
        Zs(Us.status, await Ps(Us))
      }
      async sendThroughRelay(ss, ws, Gs) {
        return null === this.relay ? null : await this.relay.send(ss, ws, Gs, this.signal(Ks(ws.byteLength)), this.deadline)
      }
      signal(ss) {
        const ws = (0, ns.x)(ss);
        return void 0 === this.deadline ? ws : (0, ns.q)([this.deadline, ws])
      }
    }
    class qs {
      async requestPutUrl(ss) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(ss) {
        return {
          targets: Array.from({
            length: ss.parts.count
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
  43945: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es
    });
    var us = Gs(39478),
      ns = Gs.n(us);

    function cs() {
      return ns()('(()=>{var ss={12:(ss,ws,Gs)=>{function us(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function ns(ss){return ss instanceof Uint8Array&&(!us()||!Buffer.isBuffer(ss))}function cs(ss){return ss instanceof ArrayBuffer}function Es(ss){return!!us()&&Buffer.isBuffer(ss)}var Ks=Gs(20).d,bs=Gs(22).d,os="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";ws.b=function(ss){if(!ns(ss)&&!cs(ss)&&!Es(ss))throw new TypeError(os);var ws=!1,Gs=!1;ns(ss)?ws=!0:cs(ss)&&(Gs=!0,ss=new Uint8Array(ss));var us,Ks,Zs,Us=new bs(ss),Ps=Us.maxCompressedLength();if(ws?(us=new Uint8Array(Ps),Zs=Us.compressToBuffer(us)):Gs?(us=new ArrayBuffer(Ps),Ks=new Uint8Array(us),Zs=Us.compressToBuffer(Ks)):(us=Buffer.alloc(Ps),Zs=Us.compressToBuffer(us)),!us.slice){var xs=new Uint8Array(Array.prototype.slice.call(us,0,Zs));if(ws)return xs;if(Gs)return xs.buffer;throw new Error("Not implemented")}return us.slice(0,Zs)}},22:(ss,ws)=>{var Gs=new Array(15);function us(ss,ws){return 506832829*ss>>>ws}function ns(ss,ws){return ss[ws]+(ss[ws+1]<<8)+(ss[ws+2]<<16)+(ss[ws+3]<<24)}function cs(ss,ws,Gs){return ss[ws]===ss[Gs]&&ss[ws+1]===ss[Gs+1]&&ss[ws+2]===ss[Gs+2]&&ss[ws+3]===ss[Gs+3]}function Es(ss,ws,Gs,us,ns){return Gs<=60?(us[ns]=Gs-1<<2,ns+=1):Gs<256?(us[ns]=240,us[ns+1]=Gs-1,ns+=2):(us[ns]=244,us[ns+1]=Gs-1&255,us[ns+2]=Gs-1>>>8,ns+=3),function(ss,ws,Gs,us,ns){var cs;for(cs=0;cs<ns;cs++)Gs[us+cs]=ss[ws+cs]}(ss,ws,us,ns,Gs),ns+Gs}function Ks(ss,ws,Gs,us){return us<12&&Gs<2048?(ss[ws]=1+(us-4<<2)+(Gs>>>8<<5),ss[ws+1]=255&Gs,ws+2):(ss[ws]=2+(us-1<<2),ss[ws+1]=255&Gs,ss[ws+2]=Gs>>>8,ws+3)}function bs(ss,ws,Gs,us){for(;us>=68;)ws=Ks(ss,ws,Gs,64),us-=64;return us>64&&(ws=Ks(ss,ws,Gs,60),us-=60),Ks(ss,ws,Gs,us)}function os(ss,ws,Ks,os,Zs){for(var Us=1;1<<Us<=Ks&&Us<=14;)Us+=1;var Ps=32-(Us-=1);"undefined"===typeof Gs[Us]&&(Gs[Us]=new Uint16Array(1<<Us));var xs,qs=Gs[Us];for(xs=0;xs<qs.length;xs++)qs[xs]=0;var ks,Qs,Ms,ls,Cs,ms,gs,rs,Ds,ys,Fs=ws+Ks,zs=ws,Os=ws,Is=!0;if(Ks>=15)for(ks=Fs-15,Ms=us(ns(ss,ws+=1),Ps);Is;){ms=32,ls=ws;do{if(Qs=Ms,gs=ms>>>5,ms+=1,ls=(ws=ls)+gs,ws>ks){Is=!1;break}Ms=us(ns(ss,ls),Ps),Cs=zs+qs[Qs],qs[Qs]=ws-zs}while(!cs(ss,ws,Cs));if(!Is)break;Zs=Es(ss,Os,ws-Os,os,Zs);do{for(rs=ws,Ds=4;ws+Ds<Fs&&ss[ws+Ds]===ss[Cs+Ds];)Ds+=1;if(ws+=Ds,Zs=bs(os,Zs,rs-Cs,Ds),Os=ws,ws>=ks){Is=!1;break}qs[us(ns(ss,ws-1),Ps)]=ws-1-zs,Cs=zs+qs[ys=us(ns(ss,ws),Ps)],qs[ys]=ws-zs}while(cs(ss,ws,Cs));if(!Is)break;Ms=us(ns(ss,ws+=1),Ps)}return Os<Fs&&(Zs=Es(ss,Os,Fs-Os,os,Zs)),Zs}function Zs(ss){this.array=ss}Zs.prototype.maxCompressedLength=function(){var ss=this.array.length;return 32+ss+Math.floor(ss/6)},Zs.prototype.compressToBuffer=function(ss){var ws,Gs=this.array,us=Gs.length,ns=0,cs=0;for(cs=function(ss,ws,Gs){do{ws[Gs]=127&ss,(ss>>>=7)>0&&(ws[Gs]+=128),Gs+=1}while(ss>0);return Gs}(us,ss,cs);ns<us;)cs=os(Gs,ns,ws=Math.min(us-ns,65536),ss,cs),ns+=ws;return cs},ws.d=Zs},20:(ss,ws)=>{var Gs=[0,255,65535,16777215,4294967295];function us(ss,ws,Gs,us,ns){var cs;for(cs=0;cs<ns;cs++)Gs[us+cs]=ss[ws+cs]}function ns(ss,ws,Gs,us){var ns;for(ns=0;ns<us;ns++)ss[ws+ns]=ss[ws-Gs+ns]}function cs(ss){this.array=ss,this.pos=0}cs.prototype.readUncompressedLength=function(){for(var ss,ws,Gs=0,us=0;us<32&&this.pos<this.array.length;){if(ss=this.array[this.pos],this.pos+=1,(ws=127&ss)<<us>>>us!==ws)return-1;if(Gs|=ws<<us,ss<128)return Gs;us+=7}return-1},cs.prototype.uncompressToBuffer=function(ss){for(var ws,cs,Es,Ks,bs=this.array,os=bs.length,Zs=this.pos,Us=0;Zs<bs.length;)if(ws=bs[Zs],Zs+=1,0===(3&ws)){if((cs=1+(ws>>>2))>60){if(Zs+3>=os)return!1;Es=cs-60,cs=1+((cs=bs[Zs]+(bs[Zs+1]<<8)+(bs[Zs+2]<<16)+(bs[Zs+3]<<24))&Gs[Es]),Zs+=Es}if(Zs+cs>os)return!1;us(bs,Zs,ss,Us,cs),Zs+=cs,Us+=cs}else{switch(3&ws){case 1:cs=4+(ws>>>2&7),Ks=bs[Zs]+(ws>>>5<<8),Zs+=1;break;case 2:if(Zs+1>=os)return!1;cs=1+(ws>>>2),Ks=bs[Zs]+(bs[Zs+1]<<8),Zs+=2;break;case 3:if(Zs+3>=os)return!1;cs=1+(ws>>>2),Ks=bs[Zs]+(bs[Zs+1]<<8)+(bs[Zs+2]<<16)+(bs[Zs+3]<<24),Zs+=4}if(0===Ks||Ks>Us)return!1;ns(ss,Us,Ks,cs),Us+=cs}return!0},ws.d=cs}},ws={};var Gs=function Gs(us){var ns=ws[us];if(void 0!==ns)return ns.exports;var cs=ws[us]={exports:{}};return ss[us](cs,cs.exports,Gs),cs.exports}(12);function us(ss){const ws=(new TextEncoder).encode(ss);return{bytes:(0,Gs.b)(ws),inflatedBytes:ws.byteLength}}const ns=self;self.onmessage=ss=>{const{id:ws,text:Gs}=ss.data,cs={id:ws,...us(Gs)};ns.postMessage(cs,[cs.bytes.buffer])}})();', "Worker", void 0, Gs.p + "replayDomChunk.worker.b90947c7.worker.js")
    }
    class Es {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = ss, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(ss) {
        return new Promise(((ws, Gs) => {
          var us;
          const ns = null !== (us = this.worker) && void 0 !== us ? us : this.start();
          if (null === ns) return void Gs(this.failure);
          const cs = this.nextId++;
          this.waiting.set(cs, {
            resolve: ws,
            reject: Gs
          });
          const Es = {
            id: cs,
            text: ss
          };
          ns.postMessage(Es), this.watchdog ??= this.startWatchdog()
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
          this.worker = new cs
        } catch (ss) {
          return this.broke(`didn't start: ${String(ss)}`), null
        }
        return this.worker.onmessage = ss => {
          const {
            id: ws,
            bytes: Gs,
            inflatedBytes: us
          } = ss.data, ns = this.waiting.get(ws);
          this.waiting.delete(ws), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === ns || void 0 === ns || ns.resolve({
            bytes: Gs,
            inflatedBytes: us
          })
        }, this.worker.onerror = ss => {
          this.broke(ss.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const ss = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - ss > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(ss) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${ss}`), this.fail(new Error(`page recording worker failed: ${ss}`))
      }
      fail(ss) {
        var ws;
        this.failure ??= ss, this.stopWatchdog(), null === (ws = this.worker) || void 0 === ws || ws.terminate(), this.worker = null;
        for (const {
            reject: Gs
          }
          of this.waiting.values()) Gs(ss);
        this.waiting.clear()
      }
    }
  },
  43925: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns
    });
    var us = Gs(43928);

    function ns(ss) {
      const ws = (new TextEncoder).encode(ss);
      return {
        bytes: (0, us.b)(ws),
        inflatedBytes: ws.byteLength
      }
    }
  },
  43947: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs
    });
    const us = 20;
    let ns = Date.now() - performance.now();

    function cs() {
      const ss = performance.now(),
        ws = Date.now();
      return Math.abs(ws - (ss + ns)) > us && (ns = ws - ss), ss + ns
    }
  },
  43951: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    var us = Gs(43954),
      ns = Gs(43963),
      cs = Gs(1396);

    function Es() {
      return {
        segmentUploadUrl: `${cs.clientSideServerUrls.indexUrl}${us.o}`,
        manifestUrl: `${cs.clientSideServerUrls.indexUrl}${us.j}`,
        timeline: {
          url: `${cs.clientSideServerUrls.indexUrl}${ns.j}`,
          maxEvents: ns.c,
          maxBodyBytes: ns.b
        }
      }
    }
  },
  43970: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      d: () => Es,
      e: () => cs
    });
    var us = Gs(1995);
    const ns = 32768;

    function cs(ss) {
      return (new TextEncoder).encode(ss).byteLength
    }
    const Es = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ss, ws, Gs, ns, cs) {
        if (this.inFlightBytes + Gs > 49152) return await fetch(ss, ws);
        this.inFlightBytes += Gs, this.countLabel(ns, 1), null === cs || void 0 === cs || cs(!0);
        const Es = () => {
          this.inFlightBytes -= Gs, this.countLabel(ns, -1)
        };
        let Ks;
        try {
          Ks = await fetch(ss, {
            ...ws,
            keepalive: !0
          })
        } catch (os) {
          var bs;
          if (Es(), null !== (bs = ws.signal) && void 0 !== bs && bs.aborted || (0, us.c)()) throw os;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", os), null === cs || void 0 === cs || cs(!1), await fetch(ss, ws)
        }
        return Es(), Ks
      }
      isInFlight(ss) {
        var ws;
        return (null !== (ws = this.inFlightLabels.get(ss)) && void 0 !== ws ? ws : 0) > 0
      }
      sendBeacon(ss, ws) {
        const Gs = cs(ws);
        return !(this.inFlightBytes + Gs > 57344) && this.beaconSent(navigator.sendBeacon(ss, new Blob([ws], {
          type: "text/plain"
        })), Gs)
      }
      sendUploadBeacon(ss, ws, Gs) {
        return !(this.inFlightBytes + Gs > 40960) && this.beaconSent(navigator.sendBeacon(ss, ws), Gs)
      }
      countLabel(ss, ws) {
        var Gs;
        void 0 !== ss && this.inFlightLabels.set(ss, (null !== (Gs = this.inFlightLabels.get(ss)) && void 0 !== Gs ? Gs : 0) + ws)
      }
      beaconSent(ss, ws) {
        return ss && (this.inFlightBytes += ws, setTimeout((() => {
          this.inFlightBytes -= ws
        }), 1e4)), ss
      }
    }
  },
  43975: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es
    });
    var us = Gs(43970),
      ns = Gs(1412);
    const cs = 6e4;
    async function Es(ss, ws) {
      const Gs = JSON.stringify(ws);
      try {
        const ws = await us.d.fetch(ss, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: Gs,
          signal: (0, ns.x)(cs)
        }, (0, us.e)(Gs));
        return await async function(ss) {
          if (!ss.ok) return 413 === ss.status ? "refused" : "retryLater";
          const ws = await ss.json();
          return "rejected" in ws ? (console.warn(`Session replay manifest refused: ${ws.reason}`), ws.retryable ? "retryLater" : "refused") : "uploaded"
        }(ws)
      } catch (Es) {
        return console.warn("Session replay manifest upload failed.", Es), "retryLater"
      }
    }
  },
  43981: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ks,
      d: () => bs
    });
    var us = Gs(43970);
    const ns = 16384,
      cs = 100,
      Es = (0, us.e)(',"domSegments":[]');

    function Ks(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ns;
      const {
        domSegments: Ks,
        ...bs
      } = ss.manifest, os = () => ({
        ...ss,
        manifest: {
          ...bs,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Zs = (0, us.e)(JSON.stringify(os())), Us = [];
      let Ps = {
          request: os(),
          items: []
        },
        xs = Zs;
      const qs = (ss, ws) => {
          var Gs;
          return "domSegments" === ws ? null !== (Gs = ss.manifest.domSegments) && void 0 !== Gs ? Gs : [] : "creatorGrants" === ws ? ss.creatorGrants : ss.manifest[ws]
        },
        ks = (ss, ws, Gs) => Gs + (ss.length > 0 ? 1 : "domSegments" === ws.list ? Es : 0);
      for (const ns of ws) {
        const ss = (0, us.e)(JSON.stringify(ns.value));
        let ws = qs(Ps.request, ns.list);
        Ps.items.length > 0 && (xs + ks(ws, ns, ss) > Gs || ws.length >= cs) && (Us.push(Ps), Ps = {
          request: os(),
          items: []
        }, xs = Zs, ws = qs(Ps.request, ns.list)), xs += ks(ws, ns, ss), "domSegments" === ns.list && (Ps.request.manifest.domSegments = ws), ws.push(ns.value), Ps.items.push(ns)
      }
      return Us.push(Ps), Us
    }

    function bs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ns;
      return Ks(ss, function(ss) {
        var ws;
        return [...ss.creatorGrants.map((ss => ({
          list: "creatorGrants",
          value: ss
        }))), ...ss.manifest.games.map((ss => ({
          list: "games",
          value: ss
        }))), ...ss.manifest.videoSegments.map((ss => ({
          list: "videoSegments",
          value: ss
        }))), ...ss.manifest.telemetrySegments.map((ss => ({
          list: "telemetrySegments",
          value: ss
        }))), ...(null !== (ws = ss.manifest.domSegments) && void 0 !== ws ? ws : []).map((ss => ({
          list: "domSegments",
          value: ss
        })))]
      }(ss), ws).map((ss => {
        let {
          request: ws
        } = ss;
        return ws
      }))
    }
  },
  43998: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    class us extends Error {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ss), this.status = ws, this.storageCode = Gs
      }
    }
  },
  43963: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      c: () => cs,
      f: () => Es,
      g: () => Ks,
      j: () => us
    });
    const us = "/index/replay/timeline",
      ns = 102400,
      cs = 100,
      Es = 64,
      Ks = 32768
  },
  43954: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      g: () => bs,
      j: () => ns,
      k: () => cs,
      o: () => us,
      p: () => Es
    });
    const us = "/index/replay/segment-upload-url",
      ns = "/index/replay/manifest";
    const cs = 65536;

    function Es(ss) {
      return {
        count: Math.ceil(ss.segmentDurationMs / ss.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * ss.bitrate / 8 * (ss.partDurationMs / 1e3)) + 32768
      }
    }
    const Ks = 24576,
      bs = (Math.ceil(Ks / 3), 432e5)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);