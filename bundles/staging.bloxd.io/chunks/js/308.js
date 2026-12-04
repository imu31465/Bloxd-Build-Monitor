export const id = 308;
export const ids = [308];
export const modules = {
  43040: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Fs
    });
    var Ps = qs(6070);
    const as = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];

    function Ys(ss) {
      return new Promise(((Ms, qs) => {
        ss.onsuccess = () => {
          Ms(ss.result)
        }, ss.onerror = () => {
          qs(ss.error)
        }
      }))
    }

    function bs(ss) {
      return new Promise(((Ms, qs) => {
        ss.oncomplete = () => {
          Ms()
        }, ss.onerror = () => {
          qs(ss.error)
        }, ss.onabort = () => {
          var Ms;
          qs(null !== (Ms = ss.error) && void 0 !== Ms ? Ms : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function gs(ss) {
      return IDBKeyRange.bound([ss], [ss, []])
    }

    function vs(ss, Ms) {
      return IDBKeyRange.bound([ss, Ms], [ss, Ms, []])
    }
    class Fs {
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
        this.write(["recordings"], (Ms => {
          Ms.objectStore("recordings").put(ss)
        }))
      }
      putVideoSequence(ss, Ms, qs) {
        this.write(["recordings", "videoSequences"], (Ps => {
          Ps.objectStore("recordings").put(ss), Ps.objectStore("videoSequences").put({
            recordingId: ss.recordingId,
            segmentId: Ms,
            sequence: qs
          })
        }))
      }
      appendVideo(ss, Ms) {
        this.write(["videoHeaders", "videoChunks"], (qs => {
          qs.objectStore("videoHeaders").put(ss);
          const Ps = qs.objectStore("videoChunks");
          for (const ss of Ms) Ps.put(ss)
        }))
      }
      putVideoProgress(ss, Ms) {
        this.write(["videoProgress", "videoChunks"], (qs => {
          if (qs.objectStore("videoProgress").put(ss), Ms > 0) {
            const {
              recordingId: Ps,
              segmentId: as
            } = ss;
            qs.objectStore("videoChunks").delete(IDBKeyRange.bound([Ps, as, 0], [Ps, as, Ms], !1, !0))
          }
        }))
      }
      removeVideoChunks(ss, Ms) {
        this.write(["videoChunks"], (qs => {
          qs.objectStore("videoChunks").delete(vs(ss, Ms))
        }))
      }
      removeVideo(ss, Ms) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (qs => {
          qs.objectStore("videoHeaders").delete([ss, Ms]), qs.objectStore("videoChunks").delete(vs(ss, Ms)), qs.objectStore("videoSequences").delete([ss, Ms]), qs.objectStore("videoProgress").delete([ss, Ms])
        }))
      }
      putTelemetry(ss) {
        this.write(["telemetry"], (Ms => {
          Ms.objectStore("telemetry").put(ss)
        }))
      }
      removeTelemetry(ss, Ms) {
        this.write(["telemetry"], (qs => {
          qs.objectStore("telemetry").delete([ss, Ms])
        }))
      }
      putDom(ss) {
        this.write(["dom"], (Ms => {
          Ms.objectStore("dom").put(ss)
        }))
      }
      queueDom(ss, Ms, qs) {
        this.write(["recordings", "dom", "domTail"], (Ps => {
          Ps.objectStore("recordings").put(ss), Ps.objectStore("dom").put(Ms), Ps.objectStore("domTail").delete(vs(Ms.recordingId, qs))
        }), (Ps => {
          console.warn(`Session replay couldn't journal page recording chunk ${Ms.sequence}; a closing tab may lose it.`, Ps), this.write(["recordings", "domTail"], (Ps => {
            Ps.objectStore("recordings").put(ss), Ps.objectStore("domTail").delete(vs(Ms.recordingId, qs))
          }))
        }))
      }
      putDomTail(ss) {
        this.tailRecordings.add(ss.recordingId), this.write(["domTail"], (Ms => {
          Ms.objectStore("domTail").put(ss)
        }))
      }
      removeDomTail(ss, Ms) {
        this.write(["domTail"], (qs => {
          qs.objectStore("domTail").delete(vs(ss, Ms))
        }))
      }
      removeDom(ss, Ms) {
        this.write(["dom"], (qs => {
          qs.objectStore("dom").delete([ss, Ms])
        }))
      }
      async listRecordings() {
        const ss = await this.open();
        return await Ys(ss.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(ss) {
        const Ms = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
          qs = gs(ss.recordingId),
          Ps = ss => Ys(Ms.objectStore(ss).getAll(qs)),
          [as, bs, vs, Fs, zs, Xs, ds] = await Promise.all([Ps("videoHeaders"), Ps("videoChunks"), Ps("videoSequences"), Ps("videoProgress"), Ps("telemetry"), Ps("dom"), Ps("domTail")]);
        return {
          recording: ss,
          telemetry: zs,
          dom: Xs,
          domTails: ds,
          video: as.map((ss => {
            var Ms, qs, Ps;
            return {
              header: ss,
              sequence: null !== (Ms = null === (qs = vs.find((Ms => Ms.segmentId === ss.segmentId))) || void 0 === qs ? void 0 : qs.sequence) && void 0 !== Ms ? Ms : null,
              progress: null !== (Ps = Fs.find((Ms => Ms.segmentId === ss.segmentId))) && void 0 !== Ps ? Ps : null,
              chunks: bs.filter((Ms => Ms.segmentId === ss.segmentId))
            }
          }))
        }
      }
      async deleteRecording(ss) {
        const Ms = (await this.open()).transaction([...as], "readwrite");
        Ms.objectStore("recordings").delete(ss);
        for (const qs of as.slice(1)) Ms.objectStore(qs).delete(gs(ss));
        await bs(Ms)
      }
      async forgetSent(ss, Ms) {
        const qs = (await this.open()).transaction([...as], "readwrite"),
          {
            recordingId: Ps
          } = ss;
        qs.objectStore("recordings").put(ss);
        for (const as of Ms.videoSegmentIds) qs.objectStore("videoHeaders").delete([Ps, as]), qs.objectStore("videoChunks").delete(vs(Ps, as)), qs.objectStore("videoSequences").delete([Ps, as]), qs.objectStore("videoProgress").delete([Ps, as]);
        for (const as of Ms.telemetrySequences) qs.objectStore("telemetry").delete([Ps, as]);
        for (const as of Ms.domSequences) qs.objectStore("dom").delete([Ps, as]);
        for (const as of Ms.domTailChunks) qs.objectStore("domTail").delete(vs(Ps, as));
        await bs(qs)
      }
      write(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss => {
          this.fail(ss)
        };
        if (this.failed) return;
        const Ps = Ps => {
          try {
            var as;
            const Ys = Ps.transaction(ss, "readwrite");
            Ms(Ys), null === (as = Ys.commit) || void 0 === as || as.call(Ys), bs(Ys).catch(qs)
          } catch (Ys) {
            qs(Ys)
          }
        };
        null === this.db ? this.open().then(Ps, (ss => {
          this.fail(ss)
        })) : Ps(this.db)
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
          const Ms = this.db.transaction(["domTail"], "readwrite");
          for (const ss of this.tailRecordings) Ms.objectStore("domTail").delete(gs(ss));
          bs(Ms).catch(ss)
        } catch (Ms) {
          ss(Ms)
        }
      }
      open() {
        return this.opening ??= new Promise(((ss, Ms) => {
          const qs = indexedDB.open(Ps.h, 4);
          qs.onupgradeneeded = ss => {
            const Ms = qs.result;
            ss.oldVersion < 1 && (Ms.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), Ms.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), Ms.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), Ms.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), Ms.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), ss.oldVersion < 2 && Ms.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), ss.oldVersion < 3 && Ms.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), Ms.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            })
          };
          let as = !1;
          qs.onblocked = () => {
            as = !0, Ms(new Error("An older tab holds the upload journal at an earlier version"))
          }, qs.onsuccess = () => {
            as ? qs.result.close() : (this.db = qs.result, this.db.onversionchange = () => {
              var ss;
              this.dropTails(), null === (ss = this.db) || void 0 === ss || ss.close(), this.db = null, this.opening = null
            }, ss(qs.result))
          }, qs.onerror = () => {
            Ms(qs.error)
          }
        })), this.opening
      }
    }
  },
  43015: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs,
      e: () => Ys,
      g: () => gs
    });
    var Ps = qs(42998);
    const as = new TextEncoder;

    function Ys(ss, Ms) {
      return new Blob([as.encode(`${JSON.stringify(ss)}\n`), Ms], {
        type: "text/plain"
      })
    }
    class bs {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = ss, this.relay = Ms, this.nowMs = qs, this.refused = !1, this.skipUntilMs = 0
      }
      async send(ss, Ms, qs, as, bs) {
        if (this.goesDirect(Ms, qs)) return null;
        const gs = Ys({
            token: this.token,
            contentType: qs,
            target: ss
          }, Ms),
          vs = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: gs,
            signal: as
          };
        let Fs;
        try {
          const ss = Ms.byteLength <= Ps.d ? await Ps.h.fetch(this.relay.url, vs, gs.size, qs) : await fetch(this.relay.url, vs);
          if (!ss.ok) throw new Error(`HTTP ${ss.status}`);
          if (Fs = await ss.json(), "refused" !== Fs.outcome && ("forwarded" !== Fs.outcome || !Number.isInteger(Fs.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Fs)}`)
        } catch (zs) {
          if (!0 === (null === bs || void 0 === bs ? void 0 : bs.aborted)) throw zs;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", zs), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === Fs.outcome ? (console.info(`Session replay's part joiner refused to relay (${Fs.reason}); uploading straight to storage.`), this.refused = !0, null) : Fs.status
      }
      beacon(ss, Ms, qs, Ps) {
        if (this.goesDirect(Ms, qs)) return null;
        const as = Ys({
          token: this.token,
          contentType: qs,
          target: ss
        }, Ms);
        return Ps.sendUploadBeacon(this.relay.url, as, as.size)
      }
      goesDirect(ss, Ms) {
        return this.refused || this.nowMs() < this.skipUntilMs || ss.byteLength > this.relay.maxBytes || "video/mp4" === Ms
      }
    }

    function gs(ss) {
      return void 0 === (null === ss || void 0 === ss ? void 0 : ss.relay) ? null : new bs(ss.token, ss.relay)
    }
    class vs {
      constructor() {
        this.relays = new Map
      }
      for (ss) {
        let Ms = this.relays.get(ss.recordingId);
        return void 0 === Ms && (Ms = gs(ss.partJoiner), this.relays.set(ss.recordingId, Ms)), Ms
      }
    }
  },
  43027: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Bs,
      g: () => os,
      h: () => vs
    });
    var Ps = qs(42998),
      as = qs(1492),
      Ys = qs(43023);
    const bs = 1024;

    function gs(ss) {
      return 6e4 + Math.ceil(ss / 16384 * 1e3)
    }

    function vs(ss, Ms, qs) {
      const as = new FormData;
      let Ys = Ms.byteLength + bs;
      for (const [bs, gs] of Object.entries(ss.fields)) as.append(bs, gs), Ys += (0, Ps.l)(bs) + (0, Ps.l)(gs);
      return as.append("file", new Blob([Ms], {
        type: qs
      })), {
        form: as,
        byteLength: Ys
      }
    }

    function Fs(ss, Ms, qs) {
      return new Ys.b(`Segment ${ss} failed with ${Ms}${null===qs?"":` (${qs})`}`, Ms, qs)
    }

    function zs(ss) {
      if (ss < 200 || ss > 299) throw Fs("POST", ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Xs(ss, Ms) {
      if ((ss < 200 || ss > 299) && (!Ms || 412 !== ss)) throw Fs("PUT", ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function ds(ss) {
      var Ms, qs;
      if (ss.ok) return null;
      let Ps;
      try {
        Ps = await ss.text()
      } catch (as) {
        return console.warn("Session replay couldn't read storage's error answer", as), null
      }
      return null !== (Ms = null === (qs = /<Code>([^<]+)<\/Code>/.exec(Ps)) || void 0 === qs ? void 0 : qs[1]) && void 0 !== Ms ? Ms : null
    }
    class os {
      constructor(ss) {
        var Ms;
        let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = ss, this.deadline = void 0, this.relay = void 0, this.deadline = qs.deadline, this.relay = null !== (Ms = qs.relay) && void 0 !== Ms ? Ms : null
      }
      requestPutUrl(ss) {
        return this.presign(ss)
      }
      requestPostTargets(ss) {
        return this.presign(ss)
      }
      async presign(ss) {
        const Ms = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(ss),
          signal: this.signal(6e4)
        });
        if (!Ms.ok) throw new Ys.b(`Segment presign failed with ${Ms.status}`, Ms.status);
        return await Ms.json()
      }
      async put(ss, Ms, qs, as) {
        const Ys = await this.sendThroughRelay({
          method: "PUT",
          url: ss,
          ifNoneMatch: as
        }, Ms, qs);
        if (null !== Ys) return void Xs(Ys, as);
        const bs = {
            method: "PUT",
            headers: {
              "Content-Type": qs,
              ...as ? {
                "If-None-Match": "*"
              } : {}
            },
            body: Ms,
            signal: this.signal(gs(Ms.byteLength))
          },
          vs = Ms.byteLength <= Ps.d ? await Ps.h.fetch(ss, bs, Ms.byteLength, qs) : await fetch(ss, bs);
        Xs(vs.status, as, await ds(vs))
      }
      async post(ss, Ms, qs) {
        const as = await this.sendThroughRelay({
          method: "POST",
          url: ss.url,
          fields: ss.fields
        }, Ms, qs);
        if (null !== as) return void zs(as);
        const {
          form: Ys,
          byteLength: bs
        } = vs(ss, Ms, qs), Fs = {
          method: "POST",
          body: Ys,
          signal: this.signal(gs(bs))
        }, Xs = bs <= Ps.d ? await Ps.h.fetch(ss.url, Fs, bs, qs) : await fetch(ss.url, Fs);
        zs(Xs.status, await ds(Xs))
      }
      async sendThroughRelay(ss, Ms, qs) {
        return null === this.relay ? null : await this.relay.send(ss, Ms, qs, this.signal(gs(Ms.byteLength)), this.deadline)
      }
      signal(ss) {
        const Ms = (0, as.u)(ss);
        return void 0 === this.deadline ? Ms : (0, as.l)([this.deadline, Ms])
      }
    }
    class Bs {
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
  42977: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs
    });
    var Ps = qs(38639),
      as = qs.n(Ps);

    function Ys() {
      return as()('(()=>{var ss={7:(ss,Ms,qs)=>{function Ps(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function as(ss){return ss instanceof Uint8Array&&(!Ps()||!Buffer.isBuffer(ss))}function Ys(ss){return ss instanceof ArrayBuffer}function bs(ss){return!!Ps()&&Buffer.isBuffer(ss)}var gs=qs(16).e,vs=qs(23).e,Fs="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";Ms.c=function(ss){if(!as(ss)&&!Ys(ss)&&!bs(ss))throw new TypeError(Fs);var Ms=!1,qs=!1;as(ss)?Ms=!0:Ys(ss)&&(qs=!0,ss=new Uint8Array(ss));var Ps,gs,zs,Xs=new vs(ss),ds=Xs.maxCompressedLength();if(Ms?(Ps=new Uint8Array(ds),zs=Xs.compressToBuffer(Ps)):qs?(Ps=new ArrayBuffer(ds),gs=new Uint8Array(Ps),zs=Xs.compressToBuffer(gs)):(Ps=Buffer.alloc(ds),zs=Xs.compressToBuffer(Ps)),!Ps.slice){var os=new Uint8Array(Array.prototype.slice.call(Ps,0,zs));if(Ms)return os;if(qs)return os.buffer;throw new Error("Not implemented")}return Ps.slice(0,zs)}},23:(ss,Ms)=>{var qs=new Array(15);function Ps(ss,Ms){return 506832829*ss>>>Ms}function as(ss,Ms){return ss[Ms]+(ss[Ms+1]<<8)+(ss[Ms+2]<<16)+(ss[Ms+3]<<24)}function Ys(ss,Ms,qs){return ss[Ms]===ss[qs]&&ss[Ms+1]===ss[qs+1]&&ss[Ms+2]===ss[qs+2]&&ss[Ms+3]===ss[qs+3]}function bs(ss,Ms,qs,Ps,as){return qs<=60?(Ps[as]=qs-1<<2,as+=1):qs<256?(Ps[as]=240,Ps[as+1]=qs-1,as+=2):(Ps[as]=244,Ps[as+1]=qs-1&255,Ps[as+2]=qs-1>>>8,as+=3),function(ss,Ms,qs,Ps,as){var Ys;for(Ys=0;Ys<as;Ys++)qs[Ps+Ys]=ss[Ms+Ys]}(ss,Ms,Ps,as,qs),as+qs}function gs(ss,Ms,qs,Ps){return Ps<12&&qs<2048?(ss[Ms]=1+(Ps-4<<2)+(qs>>>8<<5),ss[Ms+1]=255&qs,Ms+2):(ss[Ms]=2+(Ps-1<<2),ss[Ms+1]=255&qs,ss[Ms+2]=qs>>>8,Ms+3)}function vs(ss,Ms,qs,Ps){for(;Ps>=68;)Ms=gs(ss,Ms,qs,64),Ps-=64;return Ps>64&&(Ms=gs(ss,Ms,qs,60),Ps-=60),gs(ss,Ms,qs,Ps)}function Fs(ss,Ms,gs,Fs,zs){for(var Xs=1;1<<Xs<=gs&&Xs<=14;)Xs+=1;var ds=32-(Xs-=1);"undefined"===typeof qs[Xs]&&(qs[Xs]=new Uint16Array(1<<Xs));var os,Bs=qs[Xs];for(os=0;os<Bs.length;os++)Bs[os]=0;var Os,is,Ds,ts,Gs,Zs,Us,Qs,Ws,Es,cs=Ms+gs,Ss=Ms,ps=Ms,Hs=!0;if(gs>=15)for(Os=cs-15,Ds=Ps(as(ss,Ms+=1),ds);Hs;){Zs=32,ts=Ms;do{if(is=Ds,Us=Zs>>>5,Zs+=1,ts=(Ms=ts)+Us,Ms>Os){Hs=!1;break}Ds=Ps(as(ss,ts),ds),Gs=Ss+Bs[is],Bs[is]=Ms-Ss}while(!Ys(ss,Ms,Gs));if(!Hs)break;zs=bs(ss,ps,Ms-ps,Fs,zs);do{for(Qs=Ms,Ws=4;Ms+Ws<cs&&ss[Ms+Ws]===ss[Gs+Ws];)Ws+=1;if(Ms+=Ws,zs=vs(Fs,zs,Qs-Gs,Ws),ps=Ms,Ms>=Os){Hs=!1;break}Bs[Ps(as(ss,Ms-1),ds)]=Ms-1-Ss,Gs=Ss+Bs[Es=Ps(as(ss,Ms),ds)],Bs[Es]=Ms-Ss}while(Ys(ss,Ms,Gs));if(!Hs)break;Ds=Ps(as(ss,Ms+=1),ds)}return ps<cs&&(zs=bs(ss,ps,cs-ps,Fs,zs)),zs}function zs(ss){this.array=ss}zs.prototype.maxCompressedLength=function(){var ss=this.array.length;return 32+ss+Math.floor(ss/6)},zs.prototype.compressToBuffer=function(ss){var Ms,qs=this.array,Ps=qs.length,as=0,Ys=0;for(Ys=function(ss,Ms,qs){do{Ms[qs]=127&ss,(ss>>>=7)>0&&(Ms[qs]+=128),qs+=1}while(ss>0);return qs}(Ps,ss,Ys);as<Ps;)Ys=Fs(qs,as,Ms=Math.min(Ps-as,65536),ss,Ys),as+=Ms;return Ys},Ms.e=zs},16:(ss,Ms)=>{var qs=[0,255,65535,16777215,4294967295];function Ps(ss,Ms,qs,Ps,as){var Ys;for(Ys=0;Ys<as;Ys++)qs[Ps+Ys]=ss[Ms+Ys]}function as(ss,Ms,qs,Ps){var as;for(as=0;as<Ps;as++)ss[Ms+as]=ss[Ms-qs+as]}function Ys(ss){this.array=ss,this.pos=0}Ys.prototype.readUncompressedLength=function(){for(var ss,Ms,qs=0,Ps=0;Ps<32&&this.pos<this.array.length;){if(ss=this.array[this.pos],this.pos+=1,(Ms=127&ss)<<Ps>>>Ps!==Ms)return-1;if(qs|=Ms<<Ps,ss<128)return qs;Ps+=7}return-1},Ys.prototype.uncompressToBuffer=function(ss){for(var Ms,Ys,bs,gs,vs=this.array,Fs=vs.length,zs=this.pos,Xs=0;zs<vs.length;)if(Ms=vs[zs],zs+=1,0===(3&Ms)){if((Ys=1+(Ms>>>2))>60){if(zs+3>=Fs)return!1;bs=Ys-60,Ys=1+((Ys=vs[zs]+(vs[zs+1]<<8)+(vs[zs+2]<<16)+(vs[zs+3]<<24))&qs[bs]),zs+=bs}if(zs+Ys>Fs)return!1;Ps(vs,zs,ss,Xs,Ys),zs+=Ys,Xs+=Ys}else{switch(3&Ms){case 1:Ys=4+(Ms>>>2&7),gs=vs[zs]+(Ms>>>5<<8),zs+=1;break;case 2:if(zs+1>=Fs)return!1;Ys=1+(Ms>>>2),gs=vs[zs]+(vs[zs+1]<<8),zs+=2;break;case 3:if(zs+3>=Fs)return!1;Ys=1+(Ms>>>2),gs=vs[zs]+(vs[zs+1]<<8)+(vs[zs+2]<<16)+(vs[zs+3]<<24),zs+=4}if(0===gs||gs>Xs)return!1;as(ss,Xs,gs,Ys),Xs+=Ys}return!0},Ms.e=Ys}},Ms={};var qs=function qs(Ps){var as=Ms[Ps];if(void 0!==as)return as.exports;var Ys=Ms[Ps]={exports:{}};return ss[Ps](Ys,Ys.exports,qs),Ys.exports}(7);function Ps(ss){const Ms=(new TextEncoder).encode(ss);return{bytes:(0,qs.c)(Ms),inflatedBytes:Ms.byteLength}}const as=self;self.onmessage=ss=>{const{id:Ms,text:qs}=ss.data,Ys={id:Ms,...Ps(qs)};as.postMessage(Ys,[Ys.bytes.buffer])}})();', "Worker", void 0, qs.p + "replayDomChunk.worker.4b4eaa9e.worker.js")
    }
    class bs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = ss, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(ss) {
        return new Promise(((Ms, qs) => {
          var Ps;
          const as = null !== (Ps = this.worker) && void 0 !== Ps ? Ps : this.start();
          if (null === as) return void qs(this.failure);
          const Ys = this.nextId++;
          this.waiting.set(Ys, {
            resolve: Ms,
            reject: qs
          });
          const bs = {
            id: Ys,
            text: ss
          };
          as.postMessage(bs), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Ys
        } catch (ss) {
          return this.broke(`didn't start: ${String(ss)}`), null
        }
        return this.worker.onmessage = ss => {
          const {
            id: Ms,
            bytes: qs,
            inflatedBytes: Ps
          } = ss.data, as = this.waiting.get(Ms);
          this.waiting.delete(Ms), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === as || void 0 === as || as.resolve({
            bytes: qs,
            inflatedBytes: Ps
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
        var Ms;
        this.failure ??= ss, this.stopWatchdog(), null === (Ms = this.worker) || void 0 === Ms || Ms.terminate(), this.worker = null;
        for (const {
            reject: qs
          }
          of this.waiting.values()) qs(ss);
        this.waiting.clear()
      }
    }
  },
  42955: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as
    });
    var Ps = qs(42964);

    function as(ss) {
      const Ms = (new TextEncoder).encode(ss);
      return {
        bytes: (0, Ps.e)(Ms),
        inflatedBytes: Ms.byteLength
      }
    }
  },
  42985: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys
    });
    const Ps = 20;
    let as = Date.now() - performance.now();

    function Ys() {
      const ss = performance.now(),
        Ms = Date.now();
      return Math.abs(Ms - (ss + as)) > Ps && (as = Ms - ss), ss + as
    }
  },
  42990: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(42994),
      as = qs(1480);

    function Ys() {
      return {
        segmentUploadUrl: `${as.clientSideServerUrls.indexUrl}${Ps.h}`,
        manifestUrl: `${as.clientSideServerUrls.indexUrl}${Ps.f}`
      }
    }
  },
  42998: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      h: () => bs,
      l: () => Ys
    });
    var Ps = qs(2018);
    const as = 32768;

    function Ys(ss) {
      return (new TextEncoder).encode(ss).byteLength
    }
    const bs = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ss, Ms, qs, as) {
        if (this.inFlightBytes + qs > 49152) return await fetch(ss, Ms);
        this.inFlightBytes += qs, this.countLabel(as, 1);
        const Ys = () => {
          this.inFlightBytes -= qs, this.countLabel(as, -1)
        };
        let bs;
        try {
          bs = await fetch(ss, {
            ...Ms,
            keepalive: !0
          })
        } catch (vs) {
          var gs;
          if (Ys(), null !== (gs = Ms.signal) && void 0 !== gs && gs.aborted || (0, Ps.e)()) throw vs;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", vs), await fetch(ss, Ms)
        }
        return Ys(), bs
      }
      isInFlight(ss) {
        var Ms;
        return (null !== (Ms = this.inFlightLabels.get(ss)) && void 0 !== Ms ? Ms : 0) > 0
      }
      sendBeacon(ss, Ms) {
        const qs = Ys(Ms);
        return !(this.inFlightBytes + qs > 57344) && this.beaconSent(navigator.sendBeacon(ss, new Blob([Ms], {
          type: "text/plain"
        })), qs)
      }
      sendUploadBeacon(ss, Ms, qs) {
        return !(this.inFlightBytes + qs > 40960) && this.beaconSent(navigator.sendBeacon(ss, Ms), qs)
      }
      countLabel(ss, Ms) {
        var qs;
        void 0 !== ss && this.inFlightLabels.set(ss, (null !== (qs = this.inFlightLabels.get(ss)) && void 0 !== qs ? qs : 0) + Ms)
      }
      beaconSent(ss, Ms) {
        return ss && (this.inFlightBytes += Ms, setTimeout((() => {
          this.inFlightBytes -= Ms
        }), 1e4)), ss
      }
    }
  },
  43005: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs
    });
    var Ps = qs(42998),
      as = qs(1492);
    const Ys = 6e4;
    async function bs(ss, Ms) {
      const qs = JSON.stringify(Ms);
      try {
        const Ms = await Ps.h.fetch(ss, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: qs,
          signal: (0, as.u)(Ys)
        }, (0, Ps.l)(qs));
        return await async function(ss) {
          if (!ss.ok) return 413 === ss.status ? "refused" : "retryLater";
          const Ms = await ss.json();
          return "rejected" in Ms ? (console.warn(`Session replay manifest refused: ${Ms.reason}`), Ms.retryable ? "retryLater" : "refused") : "uploaded"
        }(Ms)
      } catch (bs) {
        return console.warn("Session replay manifest upload failed.", bs), "retryLater"
      }
    }
  },
  43009: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      e: () => vs
    });
    var Ps = qs(42998);
    const as = 16384,
      Ys = 100,
      bs = (0, Ps.l)(',"domSegments":[]');

    function gs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : as;
      const {
        domSegments: gs,
        ...vs
      } = ss.manifest, Fs = () => ({
        ...ss,
        manifest: {
          ...vs,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), zs = (0, Ps.l)(JSON.stringify(Fs())), Xs = [];
      let ds = {
          request: Fs(),
          items: []
        },
        os = zs;
      const Bs = (ss, Ms) => {
          var qs;
          return "domSegments" === Ms ? null !== (qs = ss.manifest.domSegments) && void 0 !== qs ? qs : [] : "creatorGrants" === Ms ? ss.creatorGrants : ss.manifest[Ms]
        },
        Os = (ss, Ms, qs) => qs + (ss.length > 0 ? 1 : "domSegments" === Ms.list ? bs : 0);
      for (const as of Ms) {
        const ss = (0, Ps.l)(JSON.stringify(as.value));
        let Ms = Bs(ds.request, as.list);
        ds.items.length > 0 && (os + Os(Ms, as, ss) > qs || Ms.length >= Ys) && (Xs.push(ds), ds = {
          request: Fs(),
          items: []
        }, os = zs, Ms = Bs(ds.request, as.list)), os += Os(Ms, as, ss), "domSegments" === as.list && (ds.request.manifest.domSegments = Ms), Ms.push(as.value), ds.items.push(as)
      }
      return Xs.push(ds), Xs
    }

    function vs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : as;
      return gs(ss, function(ss) {
        var Ms;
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
        }))), ...(null !== (Ms = ss.manifest.domSegments) && void 0 !== Ms ? Ms : []).map((ss => ({
          list: "domSegments",
          value: ss
        })))]
      }(ss), Ms).map((ss => {
        let {
          request: Ms
        } = ss;
        return Ms
      }))
    }
  },
  43023: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps
    });
    class Ps extends Error {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ss), this.status = Ms, this.storageCode = qs
      }
    }
  },
  42994: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      e: () => vs,
      f: () => as,
      g: () => Ys,
      h: () => Ps,
      i: () => bs
    });
    const Ps = "/index/replay/segment-upload-url",
      as = "/index/replay/manifest";
    const Ys = 65536;

    function bs(ss) {
      return {
        count: Math.ceil(ss.segmentDurationMs / ss.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * ss.bitrate / 8 * (ss.partDurationMs / 1e3)) + 32768
      }
    }
    const gs = 24576,
      vs = (Math.ceil(gs / 3), 432e5)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);