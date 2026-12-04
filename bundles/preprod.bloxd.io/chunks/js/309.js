export const id = 309;
export const ids = [309];
export const modules = {
  43261: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Es
    });
    var fs = xs(6151);
    const Bs = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];

    function Gs(ss) {
      return new Promise(((ds, xs) => {
        ss.onsuccess = () => {
          ds(ss.result)
        }, ss.onerror = () => {
          xs(ss.error)
        }
      }))
    }

    function Ys(ss) {
      return new Promise(((ds, xs) => {
        ss.oncomplete = () => {
          ds()
        }, ss.onerror = () => {
          xs(ss.error)
        }, ss.onabort = () => {
          var ds;
          xs(null !== (ds = ss.error) && void 0 !== ds ? ds : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function Xs(ss) {
      return IDBKeyRange.bound([ss], [ss, []])
    }

    function rs(ss, ds) {
      return IDBKeyRange.bound([ss, ds], [ss, ds, []])
    }
    class Es {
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
        this.write(["recordings"], (ds => {
          ds.objectStore("recordings").put(ss)
        }))
      }
      putVideoSequence(ss, ds, xs) {
        this.write(["recordings", "videoSequences"], (fs => {
          fs.objectStore("recordings").put(ss), fs.objectStore("videoSequences").put({
            recordingId: ss.recordingId,
            segmentId: ds,
            sequence: xs
          })
        }))
      }
      appendVideo(ss, ds) {
        this.write(["videoHeaders", "videoChunks"], (xs => {
          xs.objectStore("videoHeaders").put(ss);
          const fs = xs.objectStore("videoChunks");
          for (const ss of ds) fs.put(ss)
        }))
      }
      putVideoProgress(ss, ds) {
        this.write(["videoProgress", "videoChunks"], (xs => {
          if (xs.objectStore("videoProgress").put(ss), ds > 0) {
            const {
              recordingId: fs,
              segmentId: Bs
            } = ss;
            xs.objectStore("videoChunks").delete(IDBKeyRange.bound([fs, Bs, 0], [fs, Bs, ds], !1, !0))
          }
        }))
      }
      removeVideoChunks(ss, ds) {
        this.write(["videoChunks"], (xs => {
          xs.objectStore("videoChunks").delete(rs(ss, ds))
        }))
      }
      removeVideo(ss, ds) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (xs => {
          xs.objectStore("videoHeaders").delete([ss, ds]), xs.objectStore("videoChunks").delete(rs(ss, ds)), xs.objectStore("videoSequences").delete([ss, ds]), xs.objectStore("videoProgress").delete([ss, ds])
        }))
      }
      putTelemetry(ss) {
        this.write(["telemetry"], (ds => {
          ds.objectStore("telemetry").put(ss)
        }))
      }
      removeTelemetry(ss, ds) {
        this.write(["telemetry"], (xs => {
          xs.objectStore("telemetry").delete([ss, ds])
        }))
      }
      putDom(ss) {
        this.write(["dom"], (ds => {
          ds.objectStore("dom").put(ss)
        }))
      }
      queueDom(ss, ds, xs) {
        this.write(["recordings", "dom", "domTail"], (fs => {
          fs.objectStore("recordings").put(ss), fs.objectStore("dom").put(ds), fs.objectStore("domTail").delete(rs(ds.recordingId, xs))
        }), (fs => {
          console.warn(`Session replay couldn't journal page recording chunk ${ds.sequence}; a closing tab may lose it.`, fs), this.write(["recordings", "domTail"], (fs => {
            fs.objectStore("recordings").put(ss), fs.objectStore("domTail").delete(rs(ds.recordingId, xs))
          }))
        }))
      }
      putDomTail(ss) {
        this.tailRecordings.add(ss.recordingId), this.write(["domTail"], (ds => {
          ds.objectStore("domTail").put(ss)
        }))
      }
      removeDomTail(ss, ds) {
        this.write(["domTail"], (xs => {
          xs.objectStore("domTail").delete(rs(ss, ds))
        }))
      }
      removeDom(ss, ds) {
        this.write(["dom"], (xs => {
          xs.objectStore("dom").delete([ss, ds])
        }))
      }
      async listRecordings() {
        const ss = await this.open();
        return await Gs(ss.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(ss) {
        const ds = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
          xs = Xs(ss.recordingId),
          fs = ss => Gs(ds.objectStore(ss).getAll(xs)),
          [Bs, Ys, rs, Es, qs, Ns, Ks] = await Promise.all([fs("videoHeaders"), fs("videoChunks"), fs("videoSequences"), fs("videoProgress"), fs("telemetry"), fs("dom"), fs("domTail")]);
        return {
          recording: ss,
          telemetry: qs,
          dom: Ns,
          domTails: Ks,
          video: Bs.map((ss => {
            var ds, xs, fs;
            return {
              header: ss,
              sequence: null !== (ds = null === (xs = rs.find((ds => ds.segmentId === ss.segmentId))) || void 0 === xs ? void 0 : xs.sequence) && void 0 !== ds ? ds : null,
              progress: null !== (fs = Es.find((ds => ds.segmentId === ss.segmentId))) && void 0 !== fs ? fs : null,
              chunks: Ys.filter((ds => ds.segmentId === ss.segmentId))
            }
          }))
        }
      }
      async deleteRecording(ss) {
        const ds = (await this.open()).transaction([...Bs], "readwrite");
        ds.objectStore("recordings").delete(ss);
        for (const xs of Bs.slice(1)) ds.objectStore(xs).delete(Xs(ss));
        await Ys(ds)
      }
      async forgetSent(ss, ds) {
        const xs = (await this.open()).transaction([...Bs], "readwrite"),
          {
            recordingId: fs
          } = ss;
        xs.objectStore("recordings").put(ss);
        for (const Bs of ds.videoSegmentIds) xs.objectStore("videoHeaders").delete([fs, Bs]), xs.objectStore("videoChunks").delete(rs(fs, Bs)), xs.objectStore("videoSequences").delete([fs, Bs]), xs.objectStore("videoProgress").delete([fs, Bs]);
        for (const Bs of ds.telemetrySequences) xs.objectStore("telemetry").delete([fs, Bs]);
        for (const Bs of ds.domSequences) xs.objectStore("dom").delete([fs, Bs]);
        for (const Bs of ds.domTailChunks) xs.objectStore("domTail").delete(rs(fs, Bs));
        await Ys(xs)
      }
      write(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss => {
          this.fail(ss)
        };
        if (this.failed) return;
        const fs = fs => {
          try {
            var Bs;
            const Gs = fs.transaction(ss, "readwrite");
            ds(Gs), null === (Bs = Gs.commit) || void 0 === Bs || Bs.call(Gs), Ys(Gs).catch(xs)
          } catch (Gs) {
            xs(Gs)
          }
        };
        null === this.db ? this.open().then(fs, (ss => {
          this.fail(ss)
        })) : fs(this.db)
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
          const ds = this.db.transaction(["domTail"], "readwrite");
          for (const ss of this.tailRecordings) ds.objectStore("domTail").delete(Xs(ss));
          Ys(ds).catch(ss)
        } catch (ds) {
          ss(ds)
        }
      }
      open() {
        return this.opening ??= new Promise(((ss, ds) => {
          const xs = indexedDB.open(fs.i, 4);
          xs.onupgradeneeded = ss => {
            const ds = xs.result;
            ss.oldVersion < 1 && (ds.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), ds.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), ds.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), ds.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), ds.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), ss.oldVersion < 2 && ds.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), ss.oldVersion < 3 && ds.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), ds.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            })
          };
          let Bs = !1;
          xs.onblocked = () => {
            Bs = !0, ds(new Error("An older tab holds the upload journal at an earlier version"))
          }, xs.onsuccess = () => {
            Bs ? xs.result.close() : (this.db = xs.result, this.db.onversionchange = () => {
              var ss;
              this.dropTails(), null === (ss = this.db) || void 0 === ss || ss.close(), this.db = null, this.opening = null
            }, ss(xs.result))
          }, xs.onerror = () => {
            ds(xs.error)
          }
        })), this.opening
      }
    }
  },
  43237: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => rs,
      f: () => Gs,
      g: () => Xs
    });
    var fs = xs(43222);
    const Bs = new TextEncoder;

    function Gs(ss, ds) {
      return new Blob([Bs.encode(`${JSON.stringify(ss)}\n`), ds], {
        type: "text/plain"
      })
    }
    class Ys {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = ss, this.relay = ds, this.nowMs = xs, this.refused = !1, this.skipUntilMs = 0
      }
      async send(ss, ds, xs, Bs, Ys) {
        if (this.goesDirect(ds, xs)) return null;
        const Xs = Gs({
            token: this.token,
            contentType: xs,
            target: ss
          }, ds),
          rs = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Xs,
            signal: Bs
          };
        let Es;
        try {
          const ss = ds.byteLength <= fs.c ? await fs.f.fetch(this.relay.url, rs, Xs.size, xs) : await fetch(this.relay.url, rs);
          if (!ss.ok) throw new Error(`HTTP ${ss.status}`);
          if (Es = await ss.json(), "refused" !== Es.outcome && ("forwarded" !== Es.outcome || !Number.isInteger(Es.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Es)}`)
        } catch (qs) {
          if (!0 === (null === Ys || void 0 === Ys ? void 0 : Ys.aborted)) throw qs;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", qs), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === Es.outcome ? (console.info(`Session replay's part joiner refused to relay (${Es.reason}); uploading straight to storage.`), this.refused = !0, null) : Es.status
      }
      beacon(ss, ds, xs, fs) {
        if (this.goesDirect(ds, xs)) return null;
        const Bs = Gs({
          token: this.token,
          contentType: xs,
          target: ss
        }, ds);
        return fs.sendUploadBeacon(this.relay.url, Bs, Bs.size)
      }
      goesDirect(ss, ds) {
        return this.refused || this.nowMs() < this.skipUntilMs || ss.byteLength > this.relay.maxBytes || "video/mp4" === ds
      }
    }

    function Xs(ss) {
      return void 0 === (null === ss || void 0 === ss ? void 0 : ss.relay) ? null : new Ys(ss.token, ss.relay)
    }
    class rs {
      constructor() {
        this.relays = new Map
      }
      for (ss) {
        let ds = this.relays.get(ss.recordingId);
        return void 0 === ds && (ds = Xs(ss.partJoiner), this.relays.set(ss.recordingId, ds)), ds
      }
    }
  },
  43245: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ls,
      g: () => ws,
      i: () => rs
    });
    var fs = xs(43222),
      Bs = xs(1446),
      Gs = xs(43240);
    const Ys = 1024;

    function Xs(ss) {
      return 6e4 + Math.ceil(ss / 16384 * 1e3)
    }

    function rs(ss, ds, xs) {
      const Bs = new FormData;
      let Gs = ds.byteLength + Ys;
      for (const [Ys, Xs] of Object.entries(ss.fields)) Bs.append(Ys, Xs), Gs += (0, fs.h)(Ys) + (0, fs.h)(Xs);
      return Bs.append("file", new Blob([ds], {
        type: xs
      })), {
        form: Bs,
        byteLength: Gs
      }
    }

    function Es(ss, ds, xs) {
      return new Gs.c(`Segment ${ss} failed with ${ds}${null===xs?"":` (${xs})`}`, ds, xs)
    }

    function qs(ss) {
      if (ss < 200 || ss > 299) throw Es("POST", ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Ns(ss, ds) {
      if ((ss < 200 || ss > 299) && (!ds || 412 !== ss)) throw Es("PUT", ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function Ks(ss) {
      var ds, xs;
      if (ss.ok) return null;
      let fs;
      try {
        fs = await ss.text()
      } catch (Bs) {
        return console.warn("Session replay couldn't read storage's error answer", Bs), null
      }
      return null !== (ds = null === (xs = /<Code>([^<]+)<\/Code>/.exec(fs)) || void 0 === xs ? void 0 : xs[1]) && void 0 !== ds ? ds : null
    }
    class ws {
      constructor(ss) {
        var ds;
        let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = ss, this.deadline = void 0, this.relay = void 0, this.deadline = xs.deadline, this.relay = null !== (ds = xs.relay) && void 0 !== ds ? ds : null
      }
      requestPutUrl(ss) {
        return this.presign(ss)
      }
      requestPostTargets(ss) {
        return this.presign(ss)
      }
      async presign(ss) {
        const ds = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(ss),
          signal: this.signal(6e4)
        });
        if (!ds.ok) throw new Gs.c(`Segment presign failed with ${ds.status}`, ds.status);
        return await ds.json()
      }
      async put(ss, ds, xs, Bs) {
        const Gs = await this.sendThroughRelay({
          method: "PUT",
          url: ss,
          ifNoneMatch: Bs
        }, ds, xs);
        if (null !== Gs) return void Ns(Gs, Bs);
        const Ys = {
            method: "PUT",
            headers: {
              "Content-Type": xs,
              ...Bs ? {
                "If-None-Match": "*"
              } : {}
            },
            body: ds,
            signal: this.signal(Xs(ds.byteLength))
          },
          rs = ds.byteLength <= fs.c ? await fs.f.fetch(ss, Ys, ds.byteLength, xs) : await fetch(ss, Ys);
        Ns(rs.status, Bs, await Ks(rs))
      }
      async post(ss, ds, xs) {
        const Bs = await this.sendThroughRelay({
          method: "POST",
          url: ss.url,
          fields: ss.fields
        }, ds, xs);
        if (null !== Bs) return void qs(Bs);
        const {
          form: Gs,
          byteLength: Ys
        } = rs(ss, ds, xs), Es = {
          method: "POST",
          body: Gs,
          signal: this.signal(Xs(Ys))
        }, Ns = Ys <= fs.c ? await fs.f.fetch(ss.url, Es, Ys, xs) : await fetch(ss.url, Es);
        qs(Ns.status, await Ks(Ns))
      }
      async sendThroughRelay(ss, ds, xs) {
        return null === this.relay ? null : await this.relay.send(ss, ds, xs, this.signal(Xs(ds.byteLength)), this.deadline)
      }
      signal(ss) {
        const ds = (0, Bs.v)(ss);
        return void 0 === this.deadline ? ds : (0, Bs.h)([this.deadline, ds])
      }
    }
    class Ls {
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
  43200: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys
    });
    var fs = xs(38859),
      Bs = xs.n(fs);

    function Gs() {
      return Bs()('(()=>{var ss={8:(ss,ds,xs)=>{function fs(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Bs(ss){return ss instanceof Uint8Array&&(!fs()||!Buffer.isBuffer(ss))}function Gs(ss){return ss instanceof ArrayBuffer}function Ys(ss){return!!fs()&&Buffer.isBuffer(ss)}var Xs=xs(12).e,rs=xs(16).d,Es="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";ds.d=function(ss){if(!Bs(ss)&&!Gs(ss)&&!Ys(ss))throw new TypeError(Es);var ds=!1,xs=!1;Bs(ss)?ds=!0:Gs(ss)&&(xs=!0,ss=new Uint8Array(ss));var fs,Xs,qs,Ns=new rs(ss),Ks=Ns.maxCompressedLength();if(ds?(fs=new Uint8Array(Ks),qs=Ns.compressToBuffer(fs)):xs?(fs=new ArrayBuffer(Ks),Xs=new Uint8Array(fs),qs=Ns.compressToBuffer(Xs)):(fs=Buffer.alloc(Ks),qs=Ns.compressToBuffer(fs)),!fs.slice){var ws=new Uint8Array(Array.prototype.slice.call(fs,0,qs));if(ds)return ws;if(xs)return ws.buffer;throw new Error("Not implemented")}return fs.slice(0,qs)}},16:(ss,ds)=>{var xs=new Array(15);function fs(ss,ds){return 506832829*ss>>>ds}function Bs(ss,ds){return ss[ds]+(ss[ds+1]<<8)+(ss[ds+2]<<16)+(ss[ds+3]<<24)}function Gs(ss,ds,xs){return ss[ds]===ss[xs]&&ss[ds+1]===ss[xs+1]&&ss[ds+2]===ss[xs+2]&&ss[ds+3]===ss[xs+3]}function Ys(ss,ds,xs,fs,Bs){return xs<=60?(fs[Bs]=xs-1<<2,Bs+=1):xs<256?(fs[Bs]=240,fs[Bs+1]=xs-1,Bs+=2):(fs[Bs]=244,fs[Bs+1]=xs-1&255,fs[Bs+2]=xs-1>>>8,Bs+=3),function(ss,ds,xs,fs,Bs){var Gs;for(Gs=0;Gs<Bs;Gs++)xs[fs+Gs]=ss[ds+Gs]}(ss,ds,fs,Bs,xs),Bs+xs}function Xs(ss,ds,xs,fs){return fs<12&&xs<2048?(ss[ds]=1+(fs-4<<2)+(xs>>>8<<5),ss[ds+1]=255&xs,ds+2):(ss[ds]=2+(fs-1<<2),ss[ds+1]=255&xs,ss[ds+2]=xs>>>8,ds+3)}function rs(ss,ds,xs,fs){for(;fs>=68;)ds=Xs(ss,ds,xs,64),fs-=64;return fs>64&&(ds=Xs(ss,ds,xs,60),fs-=60),Xs(ss,ds,xs,fs)}function Es(ss,ds,Xs,Es,qs){for(var Ns=1;1<<Ns<=Xs&&Ns<=14;)Ns+=1;var Ks=32-(Ns-=1);"undefined"===typeof xs[Ns]&&(xs[Ns]=new Uint16Array(1<<Ns));var ws,Ls=xs[Ns];for(ws=0;ws<Ls.length;ws++)Ls[ws]=0;var Vs,Fs,is,Os,ps,us,gs,es,Rs,Ss,bs=ds+Xs,Ws=ds,cs=ds,Hs=!0;if(Xs>=15)for(Vs=bs-15,is=fs(Bs(ss,ds+=1),Ks);Hs;){us=32,Os=ds;do{if(Fs=is,gs=us>>>5,us+=1,Os=(ds=Os)+gs,ds>Vs){Hs=!1;break}is=fs(Bs(ss,Os),Ks),ps=Ws+Ls[Fs],Ls[Fs]=ds-Ws}while(!Gs(ss,ds,ps));if(!Hs)break;qs=Ys(ss,cs,ds-cs,Es,qs);do{for(es=ds,Rs=4;ds+Rs<bs&&ss[ds+Rs]===ss[ps+Rs];)Rs+=1;if(ds+=Rs,qs=rs(Es,qs,es-ps,Rs),cs=ds,ds>=Vs){Hs=!1;break}Ls[fs(Bs(ss,ds-1),Ks)]=ds-1-Ws,ps=Ws+Ls[Ss=fs(Bs(ss,ds),Ks)],Ls[Ss]=ds-Ws}while(Gs(ss,ds,ps));if(!Hs)break;is=fs(Bs(ss,ds+=1),Ks)}return cs<bs&&(qs=Ys(ss,cs,bs-cs,Es,qs)),qs}function qs(ss){this.array=ss}qs.prototype.maxCompressedLength=function(){var ss=this.array.length;return 32+ss+Math.floor(ss/6)},qs.prototype.compressToBuffer=function(ss){var ds,xs=this.array,fs=xs.length,Bs=0,Gs=0;for(Gs=function(ss,ds,xs){do{ds[xs]=127&ss,(ss>>>=7)>0&&(ds[xs]+=128),xs+=1}while(ss>0);return xs}(fs,ss,Gs);Bs<fs;)Gs=Es(xs,Bs,ds=Math.min(fs-Bs,65536),ss,Gs),Bs+=ds;return Gs},ds.d=qs},12:(ss,ds)=>{var xs=[0,255,65535,16777215,4294967295];function fs(ss,ds,xs,fs,Bs){var Gs;for(Gs=0;Gs<Bs;Gs++)xs[fs+Gs]=ss[ds+Gs]}function Bs(ss,ds,xs,fs){var Bs;for(Bs=0;Bs<fs;Bs++)ss[ds+Bs]=ss[ds-xs+Bs]}function Gs(ss){this.array=ss,this.pos=0}Gs.prototype.readUncompressedLength=function(){for(var ss,ds,xs=0,fs=0;fs<32&&this.pos<this.array.length;){if(ss=this.array[this.pos],this.pos+=1,(ds=127&ss)<<fs>>>fs!==ds)return-1;if(xs|=ds<<fs,ss<128)return xs;fs+=7}return-1},Gs.prototype.uncompressToBuffer=function(ss){for(var ds,Gs,Ys,Xs,rs=this.array,Es=rs.length,qs=this.pos,Ns=0;qs<rs.length;)if(ds=rs[qs],qs+=1,0===(3&ds)){if((Gs=1+(ds>>>2))>60){if(qs+3>=Es)return!1;Ys=Gs-60,Gs=1+((Gs=rs[qs]+(rs[qs+1]<<8)+(rs[qs+2]<<16)+(rs[qs+3]<<24))&xs[Ys]),qs+=Ys}if(qs+Gs>Es)return!1;fs(rs,qs,ss,Ns,Gs),qs+=Gs,Ns+=Gs}else{switch(3&ds){case 1:Gs=4+(ds>>>2&7),Xs=rs[qs]+(ds>>>5<<8),qs+=1;break;case 2:if(qs+1>=Es)return!1;Gs=1+(ds>>>2),Xs=rs[qs]+(rs[qs+1]<<8),qs+=2;break;case 3:if(qs+3>=Es)return!1;Gs=1+(ds>>>2),Xs=rs[qs]+(rs[qs+1]<<8)+(rs[qs+2]<<16)+(rs[qs+3]<<24),qs+=4}if(0===Xs||Xs>Ns)return!1;Bs(ss,Ns,Xs,Gs),Ns+=Gs}return!0},ds.e=Gs}},ds={};var xs=function xs(fs){var Bs=ds[fs];if(void 0!==Bs)return Bs.exports;var Gs=ds[fs]={exports:{}};return ss[fs](Gs,Gs.exports,xs),Gs.exports}(8);function fs(ss){const ds=(new TextEncoder).encode(ss);return{bytes:(0,xs.d)(ds),inflatedBytes:ds.byteLength}}const Bs=self;self.onmessage=ss=>{const{id:ds,text:xs}=ss.data,Gs={id:ds,...fs(xs)};Bs.postMessage(Gs,[Gs.bytes.buffer])}})();', "Worker", void 0, xs.p + "replayDomChunk.worker.5b3915a4.worker.js")
    }
    class Ys {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = ss, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(ss) {
        return new Promise(((ds, xs) => {
          var fs;
          const Bs = null !== (fs = this.worker) && void 0 !== fs ? fs : this.start();
          if (null === Bs) return void xs(this.failure);
          const Gs = this.nextId++;
          this.waiting.set(Gs, {
            resolve: ds,
            reject: xs
          });
          const Ys = {
            id: Gs,
            text: ss
          };
          Bs.postMessage(Ys), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Gs
        } catch (ss) {
          return this.broke(`didn't start: ${String(ss)}`), null
        }
        return this.worker.onmessage = ss => {
          const {
            id: ds,
            bytes: xs,
            inflatedBytes: fs
          } = ss.data, Bs = this.waiting.get(ds);
          this.waiting.delete(ds), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Bs || void 0 === Bs || Bs.resolve({
            bytes: xs,
            inflatedBytes: fs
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
        var ds;
        this.failure ??= ss, this.stopWatchdog(), null === (ds = this.worker) || void 0 === ds || ds.terminate(), this.worker = null;
        for (const {
            reject: xs
          }
          of this.waiting.values()) xs(ss);
        this.waiting.clear()
      }
    }
  },
  43180: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs
    });
    var fs = xs(43183);

    function Bs(ss) {
      const ds = (new TextEncoder).encode(ss);
      return {
        bytes: (0, fs.e)(ds),
        inflatedBytes: ds.byteLength
      }
    }
  },
  43206: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs
    });
    const fs = 20;
    let Bs = Date.now() - performance.now();

    function Gs() {
      const ss = performance.now(),
        ds = Date.now();
      return Math.abs(ds - (ss + Bs)) > fs && (Bs = ds - ss), ss + Bs
    }
  },
  43213: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    var fs = xs(43215),
      Bs = xs(1429);

    function Gs() {
      return {
        segmentUploadUrl: `${Bs.clientSideServerUrls.indexUrl}${fs.o}`,
        manifestUrl: `${Bs.clientSideServerUrls.indexUrl}${fs.l}`
      }
    }
  },
  43222: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      f: () => Ys,
      h: () => Gs
    });
    var fs = xs(1998);
    const Bs = 32768;

    function Gs(ss) {
      return (new TextEncoder).encode(ss).byteLength
    }
    const Ys = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ss, ds, xs, Bs) {
        if (this.inFlightBytes + xs > 49152) return await fetch(ss, ds);
        this.inFlightBytes += xs, this.countLabel(Bs, 1);
        const Gs = () => {
          this.inFlightBytes -= xs, this.countLabel(Bs, -1)
        };
        let Ys;
        try {
          Ys = await fetch(ss, {
            ...ds,
            keepalive: !0
          })
        } catch (rs) {
          var Xs;
          if (Gs(), null !== (Xs = ds.signal) && void 0 !== Xs && Xs.aborted || (0, fs.e)()) throw rs;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", rs), await fetch(ss, ds)
        }
        return Gs(), Ys
      }
      isInFlight(ss) {
        var ds;
        return (null !== (ds = this.inFlightLabels.get(ss)) && void 0 !== ds ? ds : 0) > 0
      }
      sendBeacon(ss, ds) {
        const xs = Gs(ds);
        return !(this.inFlightBytes + xs > 57344) && this.beaconSent(navigator.sendBeacon(ss, new Blob([ds], {
          type: "text/plain"
        })), xs)
      }
      sendUploadBeacon(ss, ds, xs) {
        return !(this.inFlightBytes + xs > 40960) && this.beaconSent(navigator.sendBeacon(ss, ds), xs)
      }
      countLabel(ss, ds) {
        var xs;
        void 0 !== ss && this.inFlightLabels.set(ss, (null !== (xs = this.inFlightLabels.get(ss)) && void 0 !== xs ? xs : 0) + ds)
      }
      beaconSent(ss, ds) {
        return ss && (this.inFlightBytes += ds, setTimeout((() => {
          this.inFlightBytes -= ds
        }), 1e4)), ss
      }
    }
  },
  43225: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys
    });
    var fs = xs(43222),
      Bs = xs(1446);
    const Gs = 6e4;
    async function Ys(ss, ds) {
      const xs = JSON.stringify(ds);
      try {
        const ds = await fs.f.fetch(ss, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: xs,
          signal: (0, Bs.v)(Gs)
        }, (0, fs.h)(xs));
        return await async function(ss) {
          if (!ss.ok) return 413 === ss.status ? "refused" : "retryLater";
          const ds = await ss.json();
          return "rejected" in ds ? (console.warn(`Session replay manifest refused: ${ds.reason}`), ds.retryable ? "retryLater" : "refused") : "uploaded"
        }(ds)
      } catch (Ys) {
        return console.warn("Session replay manifest upload failed.", Ys), "retryLater"
      }
    }
  },
  43228: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      h: () => rs
    });
    var fs = xs(43222);
    const Bs = 16384,
      Gs = 100,
      Ys = (0, fs.h)(',"domSegments":[]');

    function Xs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bs;
      const {
        domSegments: Xs,
        ...rs
      } = ss.manifest, Es = () => ({
        ...ss,
        manifest: {
          ...rs,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), qs = (0, fs.h)(JSON.stringify(Es())), Ns = [];
      let Ks = {
          request: Es(),
          items: []
        },
        ws = qs;
      const Ls = (ss, ds) => {
          var xs;
          return "domSegments" === ds ? null !== (xs = ss.manifest.domSegments) && void 0 !== xs ? xs : [] : "creatorGrants" === ds ? ss.creatorGrants : ss.manifest[ds]
        },
        Vs = (ss, ds, xs) => xs + (ss.length > 0 ? 1 : "domSegments" === ds.list ? Ys : 0);
      for (const Bs of ds) {
        const ss = (0, fs.h)(JSON.stringify(Bs.value));
        let ds = Ls(Ks.request, Bs.list);
        Ks.items.length > 0 && (ws + Vs(ds, Bs, ss) > xs || ds.length >= Gs) && (Ns.push(Ks), Ks = {
          request: Es(),
          items: []
        }, ws = qs, ds = Ls(Ks.request, Bs.list)), ws += Vs(ds, Bs, ss), "domSegments" === Bs.list && (Ks.request.manifest.domSegments = ds), ds.push(Bs.value), Ks.items.push(Bs)
      }
      return Ns.push(Ks), Ns
    }

    function rs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bs;
      return Xs(ss, function(ss) {
        var ds;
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
        }))), ...(null !== (ds = ss.manifest.domSegments) && void 0 !== ds ? ds : []).map((ss => ({
          list: "domSegments",
          value: ss
        })))]
      }(ss), ds).map((ss => {
        let {
          request: ds
        } = ss;
        return ds
      }))
    }
  },
  43240: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    class fs extends Error {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ss), this.status = ds, this.storageCode = xs
      }
    }
  },
  43215: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Xs,
      h: () => rs,
      l: () => Bs,
      n: () => Gs,
      o: () => fs,
      r: () => Ys
    });
    const fs = "/index/replay/segment-upload-url",
      Bs = "/index/replay/manifest";
    const Gs = 65536;

    function Ys(ss) {
      return {
        count: Math.ceil(ss.segmentDurationMs / ss.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * ss.bitrate / 8 * (ss.partDurationMs / 1e3)) + 32768
      }
    }
    const Xs = 24576,
      rs = (Math.ceil(Xs / 3), 432e5)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);