export const id = 308;
export const ids = [308];
export const modules = {
  43121: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => hs
    });
    var ks = ts(6194);
    const os = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];

    function Es(ss) {
      return new Promise(((Cs, ts) => {
        ss.onsuccess = () => {
          Cs(ss.result)
        }, ss.onerror = () => {
          ts(ss.error)
        }
      }))
    }

    function Ps(ss) {
      return new Promise(((Cs, ts) => {
        ss.oncomplete = () => {
          Cs()
        }, ss.onerror = () => {
          ts(ss.error)
        }, ss.onabort = () => {
          var Cs;
          ts(null !== (Cs = ss.error) && void 0 !== Cs ? Cs : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function Os(ss) {
      return IDBKeyRange.bound([ss], [ss, []])
    }

    function zs(ss, Cs) {
      return IDBKeyRange.bound([ss, Cs], [ss, Cs, []])
    }
    class hs {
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
        this.write(["recordings"], (Cs => {
          Cs.objectStore("recordings").put(ss)
        }))
      }
      putVideoSequence(ss, Cs, ts) {
        this.write(["recordings", "videoSequences"], (ks => {
          ks.objectStore("recordings").put(ss), ks.objectStore("videoSequences").put({
            recordingId: ss.recordingId,
            segmentId: Cs,
            sequence: ts
          })
        }))
      }
      appendVideo(ss, Cs) {
        this.write(["videoHeaders", "videoChunks"], (ts => {
          ts.objectStore("videoHeaders").put(ss);
          const ks = ts.objectStore("videoChunks");
          for (const ss of Cs) ks.put(ss)
        }))
      }
      putVideoProgress(ss, Cs) {
        this.write(["videoProgress", "videoChunks"], (ts => {
          if (ts.objectStore("videoProgress").put(ss), Cs > 0) {
            const {
              recordingId: ks,
              segmentId: os
            } = ss;
            ts.objectStore("videoChunks").delete(IDBKeyRange.bound([ks, os, 0], [ks, os, Cs], !1, !0))
          }
        }))
      }
      removeVideoChunks(ss, Cs) {
        this.write(["videoChunks"], (ts => {
          ts.objectStore("videoChunks").delete(zs(ss, Cs))
        }))
      }
      removeVideo(ss, Cs) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (ts => {
          ts.objectStore("videoHeaders").delete([ss, Cs]), ts.objectStore("videoChunks").delete(zs(ss, Cs)), ts.objectStore("videoSequences").delete([ss, Cs]), ts.objectStore("videoProgress").delete([ss, Cs])
        }))
      }
      putTelemetry(ss) {
        this.write(["telemetry"], (Cs => {
          Cs.objectStore("telemetry").put(ss)
        }))
      }
      removeTelemetry(ss, Cs) {
        this.write(["telemetry"], (ts => {
          ts.objectStore("telemetry").delete([ss, Cs])
        }))
      }
      putDom(ss) {
        this.write(["dom"], (Cs => {
          Cs.objectStore("dom").put(ss)
        }))
      }
      queueDom(ss, Cs, ts) {
        this.write(["recordings", "dom", "domTail"], (ks => {
          ks.objectStore("recordings").put(ss), ks.objectStore("dom").put(Cs), ks.objectStore("domTail").delete(zs(Cs.recordingId, ts))
        }), (ks => {
          console.warn(`Session replay couldn't journal page recording chunk ${Cs.sequence}; a closing tab may lose it.`, ks), this.write(["recordings", "domTail"], (ks => {
            ks.objectStore("recordings").put(ss), ks.objectStore("domTail").delete(zs(Cs.recordingId, ts))
          }))
        }))
      }
      putDomTail(ss) {
        this.tailRecordings.add(ss.recordingId), this.write(["domTail"], (Cs => {
          Cs.objectStore("domTail").put(ss)
        }))
      }
      removeDomTail(ss, Cs) {
        this.write(["domTail"], (ts => {
          ts.objectStore("domTail").delete(zs(ss, Cs))
        }))
      }
      removeDom(ss, Cs) {
        this.write(["dom"], (ts => {
          ts.objectStore("dom").delete([ss, Cs])
        }))
      }
      async listRecordings() {
        const ss = await this.open();
        return await Es(ss.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(ss) {
        const Cs = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
          ts = Os(ss.recordingId),
          ks = ss => Es(Cs.objectStore(ss).getAll(ts)),
          [os, Ps, zs, hs, ps, xs, Ds] = await Promise.all([ks("videoHeaders"), ks("videoChunks"), ks("videoSequences"), ks("videoProgress"), ks("telemetry"), ks("dom"), ks("domTail")]);
        return {
          recording: ss,
          telemetry: ps,
          dom: xs,
          domTails: Ds,
          video: os.map((ss => {
            var Cs, ts, ks;
            return {
              header: ss,
              sequence: null !== (Cs = null === (ts = zs.find((Cs => Cs.segmentId === ss.segmentId))) || void 0 === ts ? void 0 : ts.sequence) && void 0 !== Cs ? Cs : null,
              progress: null !== (ks = hs.find((Cs => Cs.segmentId === ss.segmentId))) && void 0 !== ks ? ks : null,
              chunks: Ps.filter((Cs => Cs.segmentId === ss.segmentId))
            }
          }))
        }
      }
      async deleteRecording(ss) {
        const Cs = (await this.open()).transaction([...os], "readwrite");
        Cs.objectStore("recordings").delete(ss);
        for (const ts of os.slice(1)) Cs.objectStore(ts).delete(Os(ss));
        await Ps(Cs)
      }
      async forgetSent(ss, Cs) {
        const ts = (await this.open()).transaction([...os], "readwrite"),
          {
            recordingId: ks
          } = ss;
        ts.objectStore("recordings").put(ss);
        for (const os of Cs.videoSegmentIds) ts.objectStore("videoHeaders").delete([ks, os]), ts.objectStore("videoChunks").delete(zs(ks, os)), ts.objectStore("videoSequences").delete([ks, os]), ts.objectStore("videoProgress").delete([ks, os]);
        for (const os of Cs.telemetrySequences) ts.objectStore("telemetry").delete([ks, os]);
        for (const os of Cs.domSequences) ts.objectStore("dom").delete([ks, os]);
        for (const os of Cs.domTailChunks) ts.objectStore("domTail").delete(zs(ks, os));
        await Ps(ts)
      }
      write(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss => {
          this.fail(ss)
        };
        if (this.failed) return;
        const ks = ks => {
          try {
            var os;
            const Es = ks.transaction(ss, "readwrite");
            Cs(Es), null === (os = Es.commit) || void 0 === os || os.call(Es), Ps(Es).catch(ts)
          } catch (Es) {
            ts(Es)
          }
        };
        null === this.db ? this.open().then(ks, (ss => {
          this.fail(ss)
        })) : ks(this.db)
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
          const Cs = this.db.transaction(["domTail"], "readwrite");
          for (const ss of this.tailRecordings) Cs.objectStore("domTail").delete(Os(ss));
          Ps(Cs).catch(ss)
        } catch (Cs) {
          ss(Cs)
        }
      }
      open() {
        return this.opening ??= new Promise(((ss, Cs) => {
          const ts = indexedDB.open(ks.k, 4);
          ts.onupgradeneeded = ss => {
            const Cs = ts.result;
            ss.oldVersion < 1 && (Cs.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), Cs.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), Cs.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), Cs.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), Cs.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), ss.oldVersion < 2 && Cs.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), ss.oldVersion < 3 && Cs.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), Cs.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            })
          };
          let os = !1;
          ts.onblocked = () => {
            os = !0, Cs(new Error("An older tab holds the upload journal at an earlier version"))
          }, ts.onsuccess = () => {
            os ? ts.result.close() : (this.db = ts.result, this.db.onversionchange = () => {
              var ss;
              this.dropTails(), null === (ss = this.db) || void 0 === ss || ss.close(), this.db = null, this.opening = null
            }, ss(ts.result))
          }, ts.onerror = () => {
            Cs(ts.error)
          }
        })), this.opening
      }
    }
  },
  43085: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => zs,
      f: () => Es,
      g: () => Os
    });
    var ks = ts(43068);
    const os = new TextEncoder;

    function Es(ss, Cs) {
      return new Blob([os.encode(`${JSON.stringify(ss)}\n`), Cs], {
        type: "text/plain"
      })
    }
    class Ps {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = ss, this.relay = Cs, this.nowMs = ts, this.refused = !1, this.skipUntilMs = 0
      }
      async send(ss, Cs, ts, os, Ps) {
        if (this.goesDirect(Cs, ts)) return null;
        const Os = Es({
            token: this.token,
            contentType: ts,
            target: ss
          }, Cs),
          zs = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Os,
            signal: os
          };
        let hs;
        try {
          const ss = Cs.byteLength <= ks.d ? await ks.e.fetch(this.relay.url, zs, Os.size, ts) : await fetch(this.relay.url, zs);
          if (!ss.ok) throw new Error(`HTTP ${ss.status}`);
          if (hs = await ss.json(), "refused" !== hs.outcome && ("forwarded" !== hs.outcome || !Number.isInteger(hs.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(hs)}`)
        } catch (ps) {
          if (!0 === (null === Ps || void 0 === Ps ? void 0 : Ps.aborted)) throw ps;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", ps), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === hs.outcome ? (console.info(`Session replay's part joiner refused to relay (${hs.reason}); uploading straight to storage.`), this.refused = !0, null) : hs.status
      }
      beacon(ss, Cs, ts, ks) {
        if (this.goesDirect(Cs, ts)) return null;
        const os = Es({
          token: this.token,
          contentType: ts,
          target: ss
        }, Cs);
        return ks.sendUploadBeacon(this.relay.url, os, os.size)
      }
      goesDirect(ss, Cs) {
        return this.refused || this.nowMs() < this.skipUntilMs || ss.byteLength > this.relay.maxBytes || "video/mp4" === Cs
      }
    }

    function Os(ss) {
      return void 0 === (null === ss || void 0 === ss ? void 0 : ss.relay) ? null : new Ps(ss.token, ss.relay)
    }
    class zs {
      constructor() {
        this.relays = new Map
      }
      for (ss) {
        let Cs = this.relays.get(ss.recordingId);
        return void 0 === Cs && (Cs = Os(ss.partJoiner), this.relays.set(ss.recordingId, Cs)), Cs
      }
    }
  },
  43103: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => fs,
      g: () => qs,
      k: () => zs
    });
    var ks = ts(43068),
      os = ts(1444),
      Es = ts(43094);
    const Ps = 1024;

    function Os(ss) {
      return 6e4 + Math.ceil(ss / 16384 * 1e3)
    }

    function zs(ss, Cs, ts) {
      const os = new FormData;
      let Es = Cs.byteLength + Ps;
      for (const [Ps, Os] of Object.entries(ss.fields)) os.append(Ps, Os), Es += (0, ks.h)(Ps) + (0, ks.h)(Os);
      return os.append("file", new Blob([Cs], {
        type: ts
      })), {
        form: os,
        byteLength: Es
      }
    }

    function hs(ss, Cs, ts) {
      return new Es.c(`Segment ${ss} failed with ${Cs}${null===ts?"":` (${ts})`}`, Cs, ts)
    }

    function ps(ss) {
      if (ss < 200 || ss > 299) throw hs("POST", ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function xs(ss, Cs) {
      if ((ss < 200 || ss > 299) && (!Cs || 412 !== ss)) throw hs("PUT", ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function Ds(ss) {
      var Cs, ts;
      if (ss.ok) return null;
      let ks;
      try {
        ks = await ss.text()
      } catch (os) {
        return console.warn("Session replay couldn't read storage's error answer", os), null
      }
      return null !== (Cs = null === (ts = /<Code>([^<]+)<\/Code>/.exec(ks)) || void 0 === ts ? void 0 : ts[1]) && void 0 !== Cs ? Cs : null
    }
    class qs {
      constructor(ss) {
        var Cs;
        let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = ss, this.deadline = void 0, this.relay = void 0, this.deadline = ts.deadline, this.relay = null !== (Cs = ts.relay) && void 0 !== Cs ? Cs : null
      }
      requestPutUrl(ss) {
        return this.presign(ss)
      }
      requestPostTargets(ss) {
        return this.presign(ss)
      }
      async presign(ss) {
        const Cs = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(ss),
          signal: this.signal(6e4)
        });
        if (!Cs.ok) throw new Es.c(`Segment presign failed with ${Cs.status}`, Cs.status);
        return await Cs.json()
      }
      async put(ss, Cs, ts, os) {
        const Es = await this.sendThroughRelay({
          method: "PUT",
          url: ss,
          ifNoneMatch: os
        }, Cs, ts);
        if (null !== Es) return void xs(Es, os);
        const Ps = {
            method: "PUT",
            headers: {
              "Content-Type": ts,
              ...os ? {
                "If-None-Match": "*"
              } : {}
            },
            body: Cs,
            signal: this.signal(Os(Cs.byteLength))
          },
          zs = Cs.byteLength <= ks.d ? await ks.e.fetch(ss, Ps, Cs.byteLength, ts) : await fetch(ss, Ps);
        xs(zs.status, os, await Ds(zs))
      }
      async post(ss, Cs, ts) {
        const os = await this.sendThroughRelay({
          method: "POST",
          url: ss.url,
          fields: ss.fields
        }, Cs, ts);
        if (null !== os) return void ps(os);
        const {
          form: Es,
          byteLength: Ps
        } = zs(ss, Cs, ts), hs = {
          method: "POST",
          body: Es,
          signal: this.signal(Os(Ps))
        }, xs = Ps <= ks.d ? await ks.e.fetch(ss.url, hs, Ps, ts) : await fetch(ss.url, hs);
        ps(xs.status, await Ds(xs))
      }
      async sendThroughRelay(ss, Cs, ts) {
        return null === this.relay ? null : await this.relay.send(ss, Cs, ts, this.signal(Os(Cs.byteLength)), this.deadline)
      }
      signal(ss) {
        const Cs = (0, os.A)(ss);
        return void 0 === this.deadline ? Cs : (0, os.n)([this.deadline, Cs])
      }
    }
    class fs {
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
  43040: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps
    });
    var ks = ts(38790),
      os = ts.n(ks);

    function Es() {
      return os()('(()=>{var ss={10:(ss,Cs,ts)=>{function ks(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function os(ss){return ss instanceof Uint8Array&&(!ks()||!Buffer.isBuffer(ss))}function Es(ss){return ss instanceof ArrayBuffer}function Ps(ss){return!!ks()&&Buffer.isBuffer(ss)}var Os=ts(19).b,zs=ts(25).c,hs="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";Cs.b=function(ss){if(!os(ss)&&!Es(ss)&&!Ps(ss))throw new TypeError(hs);var Cs=!1,ts=!1;os(ss)?Cs=!0:Es(ss)&&(ts=!0,ss=new Uint8Array(ss));var ks,Os,ps,xs=new zs(ss),Ds=xs.maxCompressedLength();if(Cs?(ks=new Uint8Array(Ds),ps=xs.compressToBuffer(ks)):ts?(ks=new ArrayBuffer(Ds),Os=new Uint8Array(ks),ps=xs.compressToBuffer(Os)):(ks=Buffer.alloc(Ds),ps=xs.compressToBuffer(ks)),!ks.slice){var qs=new Uint8Array(Array.prototype.slice.call(ks,0,ps));if(Cs)return qs;if(ts)return qs.buffer;throw new Error("Not implemented")}return ks.slice(0,ps)}},25:(ss,Cs)=>{var ts=new Array(15);function ks(ss,Cs){return 506832829*ss>>>Cs}function os(ss,Cs){return ss[Cs]+(ss[Cs+1]<<8)+(ss[Cs+2]<<16)+(ss[Cs+3]<<24)}function Es(ss,Cs,ts){return ss[Cs]===ss[ts]&&ss[Cs+1]===ss[ts+1]&&ss[Cs+2]===ss[ts+2]&&ss[Cs+3]===ss[ts+3]}function Ps(ss,Cs,ts,ks,os){return ts<=60?(ks[os]=ts-1<<2,os+=1):ts<256?(ks[os]=240,ks[os+1]=ts-1,os+=2):(ks[os]=244,ks[os+1]=ts-1&255,ks[os+2]=ts-1>>>8,os+=3),function(ss,Cs,ts,ks,os){var Es;for(Es=0;Es<os;Es++)ts[ks+Es]=ss[Cs+Es]}(ss,Cs,ks,os,ts),os+ts}function Os(ss,Cs,ts,ks){return ks<12&&ts<2048?(ss[Cs]=1+(ks-4<<2)+(ts>>>8<<5),ss[Cs+1]=255&ts,Cs+2):(ss[Cs]=2+(ks-1<<2),ss[Cs+1]=255&ts,ss[Cs+2]=ts>>>8,Cs+3)}function zs(ss,Cs,ts,ks){for(;ks>=68;)Cs=Os(ss,Cs,ts,64),ks-=64;return ks>64&&(Cs=Os(ss,Cs,ts,60),ks-=60),Os(ss,Cs,ts,ks)}function hs(ss,Cs,Os,hs,ps){for(var xs=1;1<<xs<=Os&&xs<=14;)xs+=1;var Ds=32-(xs-=1);"undefined"===typeof ts[xs]&&(ts[xs]=new Uint16Array(1<<xs));var qs,fs=ts[xs];for(qs=0;qs<fs.length;qs++)fs[qs]=0;var Hs,Ts,Ms,ws,Xs,As,Ss,us,ns,vs,ls=Cs+Os,Vs=Cs,Gs=Cs,as=!0;if(Os>=15)for(Hs=ls-15,Ms=ks(os(ss,Cs+=1),Ds);as;){As=32,ws=Cs;do{if(Ts=Ms,Ss=As>>>5,As+=1,ws=(Cs=ws)+Ss,Cs>Hs){as=!1;break}Ms=ks(os(ss,ws),Ds),Xs=Vs+fs[Ts],fs[Ts]=Cs-Vs}while(!Es(ss,Cs,Xs));if(!as)break;ps=Ps(ss,Gs,Cs-Gs,hs,ps);do{for(us=Cs,ns=4;Cs+ns<ls&&ss[Cs+ns]===ss[Xs+ns];)ns+=1;if(Cs+=ns,ps=zs(hs,ps,us-Xs,ns),Gs=Cs,Cs>=Hs){as=!1;break}fs[ks(os(ss,Cs-1),Ds)]=Cs-1-Vs,Xs=Vs+fs[vs=ks(os(ss,Cs),Ds)],fs[vs]=Cs-Vs}while(Es(ss,Cs,Xs));if(!as)break;Ms=ks(os(ss,Cs+=1),Ds)}return Gs<ls&&(ps=Ps(ss,Gs,ls-Gs,hs,ps)),ps}function ps(ss){this.array=ss}ps.prototype.maxCompressedLength=function(){var ss=this.array.length;return 32+ss+Math.floor(ss/6)},ps.prototype.compressToBuffer=function(ss){var Cs,ts=this.array,ks=ts.length,os=0,Es=0;for(Es=function(ss,Cs,ts){do{Cs[ts]=127&ss,(ss>>>=7)>0&&(Cs[ts]+=128),ts+=1}while(ss>0);return ts}(ks,ss,Es);os<ks;)Es=hs(ts,os,Cs=Math.min(ks-os,65536),ss,Es),os+=Cs;return Es},Cs.c=ps},19:(ss,Cs)=>{var ts=[0,255,65535,16777215,4294967295];function ks(ss,Cs,ts,ks,os){var Es;for(Es=0;Es<os;Es++)ts[ks+Es]=ss[Cs+Es]}function os(ss,Cs,ts,ks){var os;for(os=0;os<ks;os++)ss[Cs+os]=ss[Cs-ts+os]}function Es(ss){this.array=ss,this.pos=0}Es.prototype.readUncompressedLength=function(){for(var ss,Cs,ts=0,ks=0;ks<32&&this.pos<this.array.length;){if(ss=this.array[this.pos],this.pos+=1,(Cs=127&ss)<<ks>>>ks!==Cs)return-1;if(ts|=Cs<<ks,ss<128)return ts;ks+=7}return-1},Es.prototype.uncompressToBuffer=function(ss){for(var Cs,Es,Ps,Os,zs=this.array,hs=zs.length,ps=this.pos,xs=0;ps<zs.length;)if(Cs=zs[ps],ps+=1,0===(3&Cs)){if((Es=1+(Cs>>>2))>60){if(ps+3>=hs)return!1;Ps=Es-60,Es=1+((Es=zs[ps]+(zs[ps+1]<<8)+(zs[ps+2]<<16)+(zs[ps+3]<<24))&ts[Ps]),ps+=Ps}if(ps+Es>hs)return!1;ks(zs,ps,ss,xs,Es),ps+=Es,xs+=Es}else{switch(3&Cs){case 1:Es=4+(Cs>>>2&7),Os=zs[ps]+(Cs>>>5<<8),ps+=1;break;case 2:if(ps+1>=hs)return!1;Es=1+(Cs>>>2),Os=zs[ps]+(zs[ps+1]<<8),ps+=2;break;case 3:if(ps+3>=hs)return!1;Es=1+(Cs>>>2),Os=zs[ps]+(zs[ps+1]<<8)+(zs[ps+2]<<16)+(zs[ps+3]<<24),ps+=4}if(0===Os||Os>xs)return!1;os(ss,xs,Os,Es),xs+=Es}return!0},Cs.b=Es}},Cs={};var ts=function ts(ks){var os=Cs[ks];if(void 0!==os)return os.exports;var Es=Cs[ks]={exports:{}};return ss[ks](Es,Es.exports,ts),Es.exports}(10);function ks(ss){const Cs=(new TextEncoder).encode(ss);return{bytes:(0,ts.b)(Cs),inflatedBytes:Cs.byteLength}}const os=self;self.onmessage=ss=>{const{id:Cs,text:ts}=ss.data,Es={id:Cs,...ks(ts)};os.postMessage(Es,[Es.bytes.buffer])}})();', "Worker", void 0, ts.p + "replayDomChunk.worker.1d0ba3c1.worker.js")
    }
    class Ps {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = ss, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(ss) {
        return new Promise(((Cs, ts) => {
          var ks;
          const os = null !== (ks = this.worker) && void 0 !== ks ? ks : this.start();
          if (null === os) return void ts(this.failure);
          const Es = this.nextId++;
          this.waiting.set(Es, {
            resolve: Cs,
            reject: ts
          });
          const Ps = {
            id: Es,
            text: ss
          };
          os.postMessage(Ps), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Es
        } catch (ss) {
          return this.broke(`didn't start: ${String(ss)}`), null
        }
        return this.worker.onmessage = ss => {
          const {
            id: Cs,
            bytes: ts,
            inflatedBytes: ks
          } = ss.data, os = this.waiting.get(Cs);
          this.waiting.delete(Cs), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === os || void 0 === os || os.resolve({
            bytes: ts,
            inflatedBytes: ks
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
        var Cs;
        this.failure ??= ss, this.stopWatchdog(), null === (Cs = this.worker) || void 0 === Cs || Cs.terminate(), this.worker = null;
        for (const {
            reject: ts
          }
          of this.waiting.values()) ts(ss);
        this.waiting.clear()
      }
    }
  },
  43018: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(43021);

    function os(ss) {
      const Cs = (new TextEncoder).encode(ss);
      return {
        bytes: (0, ks.d)(Cs),
        inflatedBytes: Cs.byteLength
      }
    }
  },
  43043: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es
    });
    const ks = 20;
    let os = Date.now() - performance.now();

    function Es() {
      const ss = performance.now(),
        Cs = Date.now();
      return Math.abs(Cs - (ss + os)) > ks && (os = Cs - ss), ss + os
    }
  },
  43052: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(43060),
      os = ts(1438);

    function Es() {
      return {
        segmentUploadUrl: `${os.clientSideServerUrls.indexUrl}${ks.m}`,
        manifestUrl: `${os.clientSideServerUrls.indexUrl}${ks.j}`
      }
    }
  },
  43068: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      e: () => Ps,
      h: () => Es
    });
    var ks = ts(2004);
    const os = 32768;

    function Es(ss) {
      return (new TextEncoder).encode(ss).byteLength
    }
    const Ps = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ss, Cs, ts, os) {
        if (this.inFlightBytes + ts > 49152) return await fetch(ss, Cs);
        this.inFlightBytes += ts, this.countLabel(os, 1);
        const Es = () => {
          this.inFlightBytes -= ts, this.countLabel(os, -1)
        };
        let Ps;
        try {
          Ps = await fetch(ss, {
            ...Cs,
            keepalive: !0
          })
        } catch (zs) {
          var Os;
          if (Es(), null !== (Os = Cs.signal) && void 0 !== Os && Os.aborted || (0, ks.e)()) throw zs;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", zs), await fetch(ss, Cs)
        }
        return Es(), Ps
      }
      isInFlight(ss) {
        var Cs;
        return (null !== (Cs = this.inFlightLabels.get(ss)) && void 0 !== Cs ? Cs : 0) > 0
      }
      sendBeacon(ss, Cs) {
        const ts = Es(Cs);
        return !(this.inFlightBytes + ts > 57344) && this.beaconSent(navigator.sendBeacon(ss, new Blob([Cs], {
          type: "text/plain"
        })), ts)
      }
      sendUploadBeacon(ss, Cs, ts) {
        return !(this.inFlightBytes + ts > 40960) && this.beaconSent(navigator.sendBeacon(ss, Cs), ts)
      }
      countLabel(ss, Cs) {
        var ts;
        void 0 !== ss && this.inFlightLabels.set(ss, (null !== (ts = this.inFlightLabels.get(ss)) && void 0 !== ts ? ts : 0) + Cs)
      }
      beaconSent(ss, Cs) {
        return ss && (this.inFlightBytes += Cs, setTimeout((() => {
          this.inFlightBytes -= Cs
        }), 1e4)), ss
      }
    }
  },
  43073: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps
    });
    var ks = ts(43068),
      os = ts(1444);
    const Es = 6e4;
    async function Ps(ss, Cs) {
      const ts = JSON.stringify(Cs);
      try {
        const Cs = await ks.e.fetch(ss, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: ts,
          signal: (0, os.A)(Es)
        }, (0, ks.h)(ts));
        return await async function(ss) {
          if (!ss.ok) return 413 === ss.status ? "refused" : "retryLater";
          const Cs = await ss.json();
          return "rejected" in Cs ? (console.warn(`Session replay manifest refused: ${Cs.reason}`), Cs.retryable ? "retryLater" : "refused") : "uploaded"
        }(Cs)
      } catch (Ps) {
        return console.warn("Session replay manifest upload failed.", Ps), "retryLater"
      }
    }
  },
  43079: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      d: () => zs
    });
    var ks = ts(43068);
    const os = 16384,
      Es = 100,
      Ps = (0, ks.h)(',"domSegments":[]');

    function Os(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : os;
      const {
        domSegments: Os,
        ...zs
      } = ss.manifest, hs = () => ({
        ...ss,
        manifest: {
          ...zs,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), ps = (0, ks.h)(JSON.stringify(hs())), xs = [];
      let Ds = {
          request: hs(),
          items: []
        },
        qs = ps;
      const fs = (ss, Cs) => {
          var ts;
          return "domSegments" === Cs ? null !== (ts = ss.manifest.domSegments) && void 0 !== ts ? ts : [] : "creatorGrants" === Cs ? ss.creatorGrants : ss.manifest[Cs]
        },
        Hs = (ss, Cs, ts) => ts + (ss.length > 0 ? 1 : "domSegments" === Cs.list ? Ps : 0);
      for (const os of Cs) {
        const ss = (0, ks.h)(JSON.stringify(os.value));
        let Cs = fs(Ds.request, os.list);
        Ds.items.length > 0 && (qs + Hs(Cs, os, ss) > ts || Cs.length >= Es) && (xs.push(Ds), Ds = {
          request: hs(),
          items: []
        }, qs = ps, Cs = fs(Ds.request, os.list)), qs += Hs(Cs, os, ss), "domSegments" === os.list && (Ds.request.manifest.domSegments = Cs), Cs.push(os.value), Ds.items.push(os)
      }
      return xs.push(Ds), xs
    }

    function zs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os;
      return Os(ss, function(ss) {
        var Cs;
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
        }))), ...(null !== (Cs = ss.manifest.domSegments) && void 0 !== Cs ? Cs : []).map((ss => ({
          list: "domSegments",
          value: ss
        })))]
      }(ss), Cs).map((ss => {
        let {
          request: Cs
        } = ss;
        return Cs
      }))
    }
  },
  43094: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks
    });
    class ks extends Error {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ss), this.status = Cs, this.storageCode = ts
      }
    }
  },
  43060: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os,
      i: () => zs,
      j: () => os,
      l: () => Es,
      m: () => ks,
      q: () => Ps
    });
    const ks = "/index/replay/segment-upload-url",
      os = "/index/replay/manifest";
    const Es = 65536;

    function Ps(ss) {
      return {
        count: Math.ceil(ss.segmentDurationMs / ss.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * ss.bitrate / 8 * (ss.partDurationMs / 1e3)) + 32768
      }
    }
    const Os = 24576,
      zs = (Math.ceil(Os / 3), 432e5)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);