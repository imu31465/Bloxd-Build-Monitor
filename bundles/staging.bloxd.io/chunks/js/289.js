export const id = 289;
export const ids = [289];
export const modules = {
  41905: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => vs
    });
    var Ts = fs(5763);
    const ws = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];

    function Ds(ss) {
      return new Promise(((Qs, fs) => {
        ss.onsuccess = () => {
          Qs(ss.result)
        }, ss.onerror = () => {
          fs(ss.error)
        }
      }))
    }

    function Ks(ss) {
      return new Promise(((Qs, fs) => {
        ss.oncomplete = () => {
          Qs()
        }, ss.onerror = () => {
          fs(ss.error)
        }, ss.onabort = () => {
          var Qs;
          fs(null !== (Qs = ss.error) && void 0 !== Qs ? Qs : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function ls(ss) {
      return IDBKeyRange.bound([ss], [ss, []])
    }

    function Fs(ss, Qs) {
      return IDBKeyRange.bound([ss, Qs], [ss, Qs, []])
    }
    class vs {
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
        this.write(["recordings"], (Qs => {
          Qs.objectStore("recordings").put(ss)
        }))
      }
      putVideoSequence(ss, Qs, fs) {
        this.write(["recordings", "videoSequences"], (Ts => {
          Ts.objectStore("recordings").put(ss), Ts.objectStore("videoSequences").put({
            recordingId: ss.recordingId,
            segmentId: Qs,
            sequence: fs
          })
        }))
      }
      appendVideo(ss, Qs) {
        this.write(["videoHeaders", "videoChunks"], (fs => {
          fs.objectStore("videoHeaders").put(ss);
          const Ts = fs.objectStore("videoChunks");
          for (const ss of Qs) Ts.put(ss)
        }))
      }
      putVideoProgress(ss, Qs) {
        this.write(["videoProgress", "videoChunks"], (fs => {
          if (fs.objectStore("videoProgress").put(ss), Qs > 0) {
            const {
              recordingId: Ts,
              segmentId: ws
            } = ss;
            fs.objectStore("videoChunks").delete(IDBKeyRange.bound([Ts, ws, 0], [Ts, ws, Qs], !1, !0))
          }
        }))
      }
      removeVideoChunks(ss, Qs) {
        this.write(["videoChunks"], (fs => {
          fs.objectStore("videoChunks").delete(Fs(ss, Qs))
        }))
      }
      removeVideo(ss, Qs) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (fs => {
          fs.objectStore("videoHeaders").delete([ss, Qs]), fs.objectStore("videoChunks").delete(Fs(ss, Qs)), fs.objectStore("videoSequences").delete([ss, Qs]), fs.objectStore("videoProgress").delete([ss, Qs])
        }))
      }
      putTelemetry(ss) {
        this.write(["telemetry"], (Qs => {
          Qs.objectStore("telemetry").put(ss)
        }))
      }
      removeTelemetry(ss, Qs) {
        this.write(["telemetry"], (fs => {
          fs.objectStore("telemetry").delete([ss, Qs])
        }))
      }
      putDom(ss) {
        this.write(["dom"], (Qs => {
          Qs.objectStore("dom").put(ss)
        }))
      }
      queueDom(ss, Qs, fs) {
        this.write(["recordings", "dom", "domTail"], (Ts => {
          Ts.objectStore("recordings").put(ss), Ts.objectStore("dom").put(Qs), Ts.objectStore("domTail").delete(Fs(Qs.recordingId, fs))
        }), (Ts => {
          console.warn(`Session replay couldn't journal page recording chunk ${Qs.sequence}; a closing tab may lose it.`, Ts), this.write(["recordings", "domTail"], (Ts => {
            Ts.objectStore("recordings").put(ss), Ts.objectStore("domTail").delete(Fs(Qs.recordingId, fs))
          }))
        }))
      }
      putDomTail(ss) {
        this.tailRecordings.add(ss.recordingId), this.write(["domTail"], (Qs => {
          Qs.objectStore("domTail").put(ss)
        }))
      }
      removeDomTail(ss, Qs) {
        this.write(["domTail"], (fs => {
          fs.objectStore("domTail").delete(Fs(ss, Qs))
        }))
      }
      removeDom(ss, Qs) {
        this.write(["dom"], (fs => {
          fs.objectStore("dom").delete([ss, Qs])
        }))
      }
      async listRecordings() {
        const ss = await this.open();
        return await Ds(ss.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(ss) {
        const Qs = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
          fs = ls(ss.recordingId),
          Ts = ss => Ds(Qs.objectStore(ss).getAll(fs)),
          [ws, Ks, Fs, vs, Us, Hs, as] = await Promise.all([Ts("videoHeaders"), Ts("videoChunks"), Ts("videoSequences"), Ts("videoProgress"), Ts("telemetry"), Ts("dom"), Ts("domTail")]);
        return {
          recording: ss,
          telemetry: Us,
          dom: Hs,
          domTails: as,
          video: ws.map((ss => {
            var Qs, fs, Ts;
            return {
              header: ss,
              sequence: null !== (Qs = null === (fs = Fs.find((Qs => Qs.segmentId === ss.segmentId))) || void 0 === fs ? void 0 : fs.sequence) && void 0 !== Qs ? Qs : null,
              progress: null !== (Ts = vs.find((Qs => Qs.segmentId === ss.segmentId))) && void 0 !== Ts ? Ts : null,
              chunks: Ks.filter((Qs => Qs.segmentId === ss.segmentId))
            }
          }))
        }
      }
      async deleteRecording(ss) {
        const Qs = (await this.open()).transaction([...ws], "readwrite");
        Qs.objectStore("recordings").delete(ss);
        for (const fs of ws.slice(1)) Qs.objectStore(fs).delete(ls(ss));
        await Ks(Qs)
      }
      async forgetSent(ss, Qs) {
        const fs = (await this.open()).transaction([...ws], "readwrite"),
          {
            recordingId: Ts
          } = ss;
        fs.objectStore("recordings").put(ss);
        for (const ws of Qs.videoSegmentIds) fs.objectStore("videoHeaders").delete([Ts, ws]), fs.objectStore("videoChunks").delete(Fs(Ts, ws)), fs.objectStore("videoSequences").delete([Ts, ws]), fs.objectStore("videoProgress").delete([Ts, ws]);
        for (const ws of Qs.telemetrySequences) fs.objectStore("telemetry").delete([Ts, ws]);
        for (const ws of Qs.domSequences) fs.objectStore("dom").delete([Ts, ws]);
        for (const ws of Qs.domTailChunks) fs.objectStore("domTail").delete(Fs(Ts, ws));
        await Ks(fs)
      }
      write(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss => {
          this.fail(ss)
        };
        if (this.failed) return;
        const Ts = Ts => {
          try {
            var ws;
            const Ds = Ts.transaction(ss, "readwrite");
            Qs(Ds), null === (ws = Ds.commit) || void 0 === ws || ws.call(Ds), Ks(Ds).catch(fs)
          } catch (Ds) {
            fs(Ds)
          }
        };
        null === this.db ? this.open().then(Ts, (ss => {
          this.fail(ss)
        })) : Ts(this.db)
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
          const Qs = this.db.transaction(["domTail"], "readwrite");
          for (const ss of this.tailRecordings) Qs.objectStore("domTail").delete(ls(ss));
          Ks(Qs).catch(ss)
        } catch (Qs) {
          ss(Qs)
        }
      }
      open() {
        return this.opening ??= new Promise(((ss, Qs) => {
          const fs = indexedDB.open(Ts.h, 4);
          fs.onupgradeneeded = ss => {
            const Qs = fs.result;
            ss.oldVersion < 1 && (Qs.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), Qs.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), Qs.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), Qs.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), Qs.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), ss.oldVersion < 2 && Qs.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), ss.oldVersion < 3 && Qs.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), Qs.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            })
          };
          let ws = !1;
          fs.onblocked = () => {
            ws = !0, Qs(new Error("An older tab holds the upload journal at an earlier version"))
          }, fs.onsuccess = () => {
            ws ? fs.result.close() : (this.db = fs.result, this.db.onversionchange = () => {
              var ss;
              this.dropTails(), null === (ss = this.db) || void 0 === ss || ss.close(), this.db = null, this.opening = null
            }, ss(fs.result))
          }, fs.onerror = () => {
            Qs(fs.error)
          }
        })), this.opening
      }
    }
  },
  41855: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Fs,
      i: () => Ds,
      k: () => ls
    });
    var Ts = fs(41847);
    const ws = new TextEncoder;

    function Ds(ss, Qs) {
      return new Blob([ws.encode(`${JSON.stringify(ss)}\n`), Qs], {
        type: "text/plain"
      })
    }
    class Ks {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = ss, this.relay = Qs, this.nowMs = fs, this.refused = !1, this.skipUntilMs = 0
      }
      async send(ss, Qs, fs, ws, Ks) {
        if (this.goesDirect(Qs, fs)) return null;
        const ls = Ds({
            token: this.token,
            contentType: fs,
            target: ss
          }, Qs),
          Fs = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: ls,
            signal: ws
          };
        let vs;
        try {
          const ss = Qs.byteLength <= Ts.b ? await Ts.c.fetch(this.relay.url, Fs, ls.size, fs) : await fetch(this.relay.url, Fs);
          if (!ss.ok) throw new Error(`HTTP ${ss.status}`);
          if (vs = await ss.json(), "refused" !== vs.outcome && ("forwarded" !== vs.outcome || !Number.isInteger(vs.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(vs)}`)
        } catch (Us) {
          if (!0 === (null === Ks || void 0 === Ks ? void 0 : Ks.aborted)) throw Us;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Us), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === vs.outcome ? (console.info(`Session replay's part joiner refused to relay (${vs.reason}); uploading straight to storage.`), this.refused = !0, null) : vs.status
      }
      beacon(ss, Qs, fs, Ts) {
        if (this.goesDirect(Qs, fs)) return null;
        const ws = Ds({
          token: this.token,
          contentType: fs,
          target: ss
        }, Qs);
        return Ts.sendUploadBeacon(this.relay.url, ws, ws.size)
      }
      goesDirect(ss, Qs) {
        return this.refused || this.nowMs() < this.skipUntilMs || ss.byteLength > this.relay.maxBytes || "video/mp4" === Qs
      }
    }

    function ls(ss) {
      return void 0 === (null === ss || void 0 === ss ? void 0 : ss.relay) ? null : new Ks(ss.token, ss.relay)
    }
    class Fs {
      constructor() {
        this.relays = new Map
      }
      for (ss) {
        let Qs = this.relays.get(ss.recordingId);
        return void 0 === Qs && (Qs = ls(ss.partJoiner), this.relays.set(ss.recordingId, Qs)), Qs
      }
    }
  },
  41889: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Os,
      d: () => Bs,
      e: () => Fs
    });
    var Ts = fs(41847),
      ws = fs(1284),
      Ds = fs(41864);
    const Ks = 1024;

    function ls(ss) {
      return 6e4 + Math.ceil(ss / 16384 * 1e3)
    }

    function Fs(ss, Qs, fs) {
      const ws = new FormData;
      let Ds = Qs.byteLength + Ks;
      for (const [Ks, ls] of Object.entries(ss.fields)) ws.append(Ks, ls), Ds += (0, Ts.d)(Ks) + (0, Ts.d)(ls);
      return ws.append("file", new Blob([Qs], {
        type: fs
      })), {
        form: ws,
        byteLength: Ds
      }
    }

    function vs(ss, Qs, fs) {
      return new Ds.b(`Segment ${ss} failed with ${Qs}${null===fs?"":` (${fs})`}`, Qs, fs)
    }

    function Us(ss) {
      if (ss < 200 || ss > 299) throw vs("POST", ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Hs(ss, Qs) {
      if ((ss < 200 || ss > 299) && (!Qs || 412 !== ss)) throw vs("PUT", ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function as(ss) {
      var Qs, fs;
      if (ss.ok) return null;
      let Ts;
      try {
        Ts = await ss.text()
      } catch (ws) {
        return console.warn("Session replay couldn't read storage's error answer", ws), null
      }
      return null !== (Qs = null === (fs = /<Code>([^<]+)<\/Code>/.exec(Ts)) || void 0 === fs ? void 0 : fs[1]) && void 0 !== Qs ? Qs : null
    }
    class Bs {
      constructor(ss) {
        var Qs;
        let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = ss, this.deadline = void 0, this.relay = void 0, this.deadline = fs.deadline, this.relay = null !== (Qs = fs.relay) && void 0 !== Qs ? Qs : null
      }
      requestPutUrl(ss) {
        return this.presign(ss)
      }
      requestPostTargets(ss) {
        return this.presign(ss)
      }
      async presign(ss) {
        const Qs = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(ss),
          signal: this.signal(6e4)
        });
        if (!Qs.ok) throw new Ds.b(`Segment presign failed with ${Qs.status}`, Qs.status);
        return await Qs.json()
      }
      async put(ss, Qs, fs, ws) {
        const Ds = await this.sendThroughRelay({
          method: "PUT",
          url: ss,
          ifNoneMatch: ws
        }, Qs, fs);
        if (null !== Ds) return void Hs(Ds, ws);
        const Ks = {
            method: "PUT",
            headers: {
              "Content-Type": fs,
              ...ws ? {
                "If-None-Match": "*"
              } : {}
            },
            body: Qs,
            signal: this.signal(ls(Qs.byteLength))
          },
          Fs = Qs.byteLength <= Ts.b ? await Ts.c.fetch(ss, Ks, Qs.byteLength, fs) : await fetch(ss, Ks);
        Hs(Fs.status, ws, await as(Fs))
      }
      async post(ss, Qs, fs) {
        const ws = await this.sendThroughRelay({
          method: "POST",
          url: ss.url,
          fields: ss.fields
        }, Qs, fs);
        if (null !== ws) return void Us(ws);
        const {
          form: Ds,
          byteLength: Ks
        } = Fs(ss, Qs, fs), vs = {
          method: "POST",
          body: Ds,
          signal: this.signal(ls(Ks))
        }, Hs = Ks <= Ts.b ? await Ts.c.fetch(ss.url, vs, Ks, fs) : await fetch(ss.url, vs);
        Us(Hs.status, await as(Hs))
      }
      async sendThroughRelay(ss, Qs, fs) {
        return null === this.relay ? null : await this.relay.send(ss, Qs, fs, this.signal(ls(Qs.byteLength)), this.deadline)
      }
      signal(ss) {
        const Qs = (0, ws.r)(ss);
        return void 0 === this.deadline ? Qs : (0, ws.j)([this.deadline, Qs])
      }
    }
    class Os {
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
  41835: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks
    });
    var Ts = fs(37890),
      ws = fs.n(Ts);

    function Ds() {
      return ws()('(()=>{var ss={7:(ss,Qs,fs)=>{function Ts(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function ws(ss){return ss instanceof Uint8Array&&(!Ts()||!Buffer.isBuffer(ss))}function Ds(ss){return ss instanceof ArrayBuffer}function Ks(ss){return!!Ts()&&Buffer.isBuffer(ss)}var ls=fs(16).e,Fs=fs(18).e,vs="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";Qs.c=function(ss){if(!ws(ss)&&!Ds(ss)&&!Ks(ss))throw new TypeError(vs);var Qs=!1,fs=!1;ws(ss)?Qs=!0:Ds(ss)&&(fs=!0,ss=new Uint8Array(ss));var Ts,ls,Us,Hs=new Fs(ss),as=Hs.maxCompressedLength();if(Qs?(Ts=new Uint8Array(as),Us=Hs.compressToBuffer(Ts)):fs?(Ts=new ArrayBuffer(as),ls=new Uint8Array(Ts),Us=Hs.compressToBuffer(ls)):(Ts=Buffer.alloc(as),Us=Hs.compressToBuffer(Ts)),!Ts.slice){var Bs=new Uint8Array(Array.prototype.slice.call(Ts,0,Us));if(Qs)return Bs;if(fs)return Bs.buffer;throw new Error("Not implemented")}return Ts.slice(0,Us)}},18:(ss,Qs)=>{var fs=new Array(15);function Ts(ss,Qs){return 506832829*ss>>>Qs}function ws(ss,Qs){return ss[Qs]+(ss[Qs+1]<<8)+(ss[Qs+2]<<16)+(ss[Qs+3]<<24)}function Ds(ss,Qs,fs){return ss[Qs]===ss[fs]&&ss[Qs+1]===ss[fs+1]&&ss[Qs+2]===ss[fs+2]&&ss[Qs+3]===ss[fs+3]}function Ks(ss,Qs,fs,Ts,ws){return fs<=60?(Ts[ws]=fs-1<<2,ws+=1):fs<256?(Ts[ws]=240,Ts[ws+1]=fs-1,ws+=2):(Ts[ws]=244,Ts[ws+1]=fs-1&255,Ts[ws+2]=fs-1>>>8,ws+=3),function(ss,Qs,fs,Ts,ws){var Ds;for(Ds=0;Ds<ws;Ds++)fs[Ts+Ds]=ss[Qs+Ds]}(ss,Qs,Ts,ws,fs),ws+fs}function ls(ss,Qs,fs,Ts){return Ts<12&&fs<2048?(ss[Qs]=1+(Ts-4<<2)+(fs>>>8<<5),ss[Qs+1]=255&fs,Qs+2):(ss[Qs]=2+(Ts-1<<2),ss[Qs+1]=255&fs,ss[Qs+2]=fs>>>8,Qs+3)}function Fs(ss,Qs,fs,Ts){for(;Ts>=68;)Qs=ls(ss,Qs,fs,64),Ts-=64;return Ts>64&&(Qs=ls(ss,Qs,fs,60),Ts-=60),ls(ss,Qs,fs,Ts)}function vs(ss,Qs,ls,vs,Us){for(var Hs=1;1<<Hs<=ls&&Hs<=14;)Hs+=1;var as=32-(Hs-=1);"undefined"===typeof fs[Hs]&&(fs[Hs]=new Uint16Array(1<<Hs));var Bs,Os=fs[Hs];for(Bs=0;Bs<Os.length;Bs++)Os[Bs]=0;var As,Ms,ys,es,ns,Ns,cs,Gs,Cs,ks,hs=Qs+ls,Zs=Qs,Ls=Qs,ds=!0;if(ls>=15)for(As=hs-15,ys=Ts(ws(ss,Qs+=1),as);ds;){Ns=32,es=Qs;do{if(Ms=ys,cs=Ns>>>5,Ns+=1,es=(Qs=es)+cs,Qs>As){ds=!1;break}ys=Ts(ws(ss,es),as),ns=Zs+Os[Ms],Os[Ms]=Qs-Zs}while(!Ds(ss,Qs,ns));if(!ds)break;Us=Ks(ss,Ls,Qs-Ls,vs,Us);do{for(Gs=Qs,Cs=4;Qs+Cs<hs&&ss[Qs+Cs]===ss[ns+Cs];)Cs+=1;if(Qs+=Cs,Us=Fs(vs,Us,Gs-ns,Cs),Ls=Qs,Qs>=As){ds=!1;break}Os[Ts(ws(ss,Qs-1),as)]=Qs-1-Zs,ns=Zs+Os[ks=Ts(ws(ss,Qs),as)],Os[ks]=Qs-Zs}while(Ds(ss,Qs,ns));if(!ds)break;ys=Ts(ws(ss,Qs+=1),as)}return Ls<hs&&(Us=Ks(ss,Ls,hs-Ls,vs,Us)),Us}function Us(ss){this.array=ss}Us.prototype.maxCompressedLength=function(){var ss=this.array.length;return 32+ss+Math.floor(ss/6)},Us.prototype.compressToBuffer=function(ss){var Qs,fs=this.array,Ts=fs.length,ws=0,Ds=0;for(Ds=function(ss,Qs,fs){do{Qs[fs]=127&ss,(ss>>>=7)>0&&(Qs[fs]+=128),fs+=1}while(ss>0);return fs}(Ts,ss,Ds);ws<Ts;)Ds=vs(fs,ws,Qs=Math.min(Ts-ws,65536),ss,Ds),ws+=Qs;return Ds},Qs.e=Us},16:(ss,Qs)=>{var fs=[0,255,65535,16777215,4294967295];function Ts(ss,Qs,fs,Ts,ws){var Ds;for(Ds=0;Ds<ws;Ds++)fs[Ts+Ds]=ss[Qs+Ds]}function ws(ss,Qs,fs,Ts){var ws;for(ws=0;ws<Ts;ws++)ss[Qs+ws]=ss[Qs-fs+ws]}function Ds(ss){this.array=ss,this.pos=0}Ds.prototype.readUncompressedLength=function(){for(var ss,Qs,fs=0,Ts=0;Ts<32&&this.pos<this.array.length;){if(ss=this.array[this.pos],this.pos+=1,(Qs=127&ss)<<Ts>>>Ts!==Qs)return-1;if(fs|=Qs<<Ts,ss<128)return fs;Ts+=7}return-1},Ds.prototype.uncompressToBuffer=function(ss){for(var Qs,Ds,Ks,ls,Fs=this.array,vs=Fs.length,Us=this.pos,Hs=0;Us<Fs.length;)if(Qs=Fs[Us],Us+=1,0===(3&Qs)){if((Ds=1+(Qs>>>2))>60){if(Us+3>=vs)return!1;Ks=Ds-60,Ds=1+((Ds=Fs[Us]+(Fs[Us+1]<<8)+(Fs[Us+2]<<16)+(Fs[Us+3]<<24))&fs[Ks]),Us+=Ks}if(Us+Ds>vs)return!1;Ts(Fs,Us,ss,Hs,Ds),Us+=Ds,Hs+=Ds}else{switch(3&Qs){case 1:Ds=4+(Qs>>>2&7),ls=Fs[Us]+(Qs>>>5<<8),Us+=1;break;case 2:if(Us+1>=vs)return!1;Ds=1+(Qs>>>2),ls=Fs[Us]+(Fs[Us+1]<<8),Us+=2;break;case 3:if(Us+3>=vs)return!1;Ds=1+(Qs>>>2),ls=Fs[Us]+(Fs[Us+1]<<8)+(Fs[Us+2]<<16)+(Fs[Us+3]<<24),Us+=4}if(0===ls||ls>Hs)return!1;ws(ss,Hs,ls,Ds),Hs+=Ds}return!0},Qs.e=Ds}},Qs={};var fs=function fs(Ts){var ws=Qs[Ts];if(void 0!==ws)return ws.exports;var Ds=Qs[Ts]={exports:{}};return ss[Ts](Ds,Ds.exports,fs),Ds.exports}(7);function Ts(ss){const Qs=(new TextEncoder).encode(ss);return{bytes:(0,fs.c)(Qs),inflatedBytes:Qs.byteLength}}const ws=self;self.onmessage=ss=>{const{id:Qs,text:fs}=ss.data,Ds={id:Qs,...Ts(fs)};ws.postMessage(Ds,[Ds.bytes.buffer])}})();', "Worker", void 0, fs.p + "replayDomChunk.worker.e00c48a9.worker.js")
    }
    class Ks {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = ss, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(ss) {
        return new Promise(((Qs, fs) => {
          var Ts;
          const ws = null !== (Ts = this.worker) && void 0 !== Ts ? Ts : this.start();
          if (null === ws) return void fs(this.failure);
          const Ds = this.nextId++;
          this.waiting.set(Ds, {
            resolve: Qs,
            reject: fs
          });
          const Ks = {
            id: Ds,
            text: ss
          };
          ws.postMessage(Ks), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Ds
        } catch (ss) {
          return this.broke(`didn't start: ${String(ss)}`), null
        }
        return this.worker.onmessage = ss => {
          const {
            id: Qs,
            bytes: fs,
            inflatedBytes: Ts
          } = ss.data, ws = this.waiting.get(Qs);
          this.waiting.delete(Qs), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === ws || void 0 === ws || ws.resolve({
            bytes: fs,
            inflatedBytes: Ts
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
        var Qs;
        this.failure ??= ss, this.stopWatchdog(), null === (Qs = this.worker) || void 0 === Qs || Qs.terminate(), this.worker = null;
        for (const {
            reject: fs
          }
          of this.waiting.values()) fs(ss);
        this.waiting.clear()
      }
    }
  },
  41813: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws
    });
    var Ts = fs(41821);

    function ws(ss) {
      const Qs = (new TextEncoder).encode(ss);
      return {
        bytes: (0, Ts.b)(Qs),
        inflatedBytes: Qs.byteLength
      }
    }
  },
  41867: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    const Ts = 20;
    let ws = Date.now() - performance.now();

    function Ds() {
      const ss = performance.now(),
        Qs = Date.now();
      return Math.abs(Qs - (ss + ws)) > Ts && (ws = Qs - ss), ss + ws
    }
  },
  41838: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds
    });
    var Ts = fs(41845),
      ws = fs(1272);

    function Ds() {
      return {
        segmentUploadUrl: `${ws.clientSideServerUrls.indexUrl}${Ts.j}`,
        manifestUrl: `${ws.clientSideServerUrls.indexUrl}${Ts.g}`
      }
    }
  },
  41847: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts,
      c: () => Ds,
      d: () => ws
    });
    const Ts = 32768;

    function ws(ss) {
      return (new TextEncoder).encode(ss).byteLength
    }
    const Ds = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ss, Qs, fs, Ts) {
        if (this.inFlightBytes + fs > 49152) return await fetch(ss, Qs);
        this.inFlightBytes += fs, this.countLabel(Ts, 1);
        const ws = () => {
          this.inFlightBytes -= fs, this.countLabel(Ts, -1)
        };
        let Ds;
        try {
          Ds = await fetch(ss, {
            ...Qs,
            keepalive: !0
          })
        } catch (ls) {
          var Ks;
          if (ws(), null !== (Ks = Qs.signal) && void 0 !== Ks && Ks.aborted) throw ls;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", ls), await fetch(ss, Qs)
        }
        return ws(), Ds
      }
      isInFlight(ss) {
        var Qs;
        return (null !== (Qs = this.inFlightLabels.get(ss)) && void 0 !== Qs ? Qs : 0) > 0
      }
      sendBeacon(ss, Qs) {
        const fs = ws(Qs);
        return !(this.inFlightBytes + fs > 57344) && this.beaconSent(navigator.sendBeacon(ss, new Blob([Qs], {
          type: "text/plain"
        })), fs)
      }
      sendUploadBeacon(ss, Qs, fs) {
        return !(this.inFlightBytes + fs > 40960) && this.beaconSent(navigator.sendBeacon(ss, Qs), fs)
      }
      countLabel(ss, Qs) {
        var fs;
        void 0 !== ss && this.inFlightLabels.set(ss, (null !== (fs = this.inFlightLabels.get(ss)) && void 0 !== fs ? fs : 0) + Qs)
      }
      beaconSent(ss, Qs) {
        return ss && (this.inFlightBytes += Qs, setTimeout((() => {
          this.inFlightBytes -= Qs
        }), 1e4)), ss
      }
    }
  },
  41876: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ks
    });
    var Ts = fs(41847),
      ws = fs(1284);
    const Ds = 6e4;
    async function Ks(ss, Qs) {
      const fs = JSON.stringify(Qs);
      try {
        const Qs = await Ts.c.fetch(ss, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: fs,
          signal: (0, ws.r)(Ds)
        }, (0, Ts.d)(fs));
        return await async function(ss) {
          if (!ss.ok) return 413 === ss.status ? "refused" : "retryLater";
          const Qs = await ss.json();
          return "rejected" in Qs ? (console.warn(`Session replay manifest refused: ${Qs.reason}`), Qs.retryable ? "retryLater" : "refused") : "uploaded"
        }(Qs)
      } catch (Ks) {
        return console.warn("Session replay manifest upload failed.", Ks), "retryLater"
      }
    }
  },
  41881: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      g: () => Fs
    });
    var Ts = fs(41847);
    const ws = 16384,
      Ds = 100,
      Ks = (0, Ts.d)(',"domSegments":[]');

    function ls(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ws;
      const {
        domSegments: ls,
        ...Fs
      } = ss.manifest, vs = () => ({
        ...ss,
        manifest: {
          ...Fs,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Us = (0, Ts.d)(JSON.stringify(vs())), Hs = [];
      let as = {
          request: vs(),
          items: []
        },
        Bs = Us;
      const Os = (ss, Qs) => {
          var fs;
          return "domSegments" === Qs ? null !== (fs = ss.manifest.domSegments) && void 0 !== fs ? fs : [] : "creatorGrants" === Qs ? ss.creatorGrants : ss.manifest[Qs]
        },
        As = (ss, Qs, fs) => fs + (ss.length > 0 ? 1 : "domSegments" === Qs.list ? Ks : 0);
      for (const ws of Qs) {
        const ss = (0, Ts.d)(JSON.stringify(ws.value));
        let Qs = Os(as.request, ws.list);
        as.items.length > 0 && (Bs + As(Qs, ws, ss) > fs || Qs.length >= Ds) && (Hs.push(as), as = {
          request: vs(),
          items: []
        }, Bs = Us, Qs = Os(as.request, ws.list)), Bs += As(Qs, ws, ss), "domSegments" === ws.list && (as.request.manifest.domSegments = Qs), Qs.push(ws.value), as.items.push(ws)
      }
      return Hs.push(as), Hs
    }

    function Fs(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws;
      return ls(ss, function(ss) {
        var Qs;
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
        }))), ...(null !== (Qs = ss.manifest.domSegments) && void 0 !== Qs ? Qs : []).map((ss => ({
          list: "domSegments",
          value: ss
        })))]
      }(ss), Qs).map((ss => {
        let {
          request: Qs
        } = ss;
        return Qs
      }))
    }
  },
  41864: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts
    });
    class Ts extends Error {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ss), this.status = Qs, this.storageCode = fs
      }
    }
  },
  41845: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      g: () => ws,
      h: () => Ds,
      j: () => Ts,
      m: () => Ks
    });
    const Ts = "/index/replay/segment-upload-url",
      ws = "/index/replay/manifest";
    const Ds = 65536;

    function Ks(ss) {
      return {
        count: Math.ceil(ss.segmentDurationMs / ss.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * ss.bitrate / 8 * (ss.partDurationMs / 1e3)) + 32768
      }
    }
    const ls = 432e5
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);