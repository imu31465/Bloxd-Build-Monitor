export const id = 322;
export const ids = [322];
export const modules = {
  44351: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => et
    });
    var Lt = ht(6686);
    const Rt = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function At(tt) {
      return new Promise(((pt, ht) => {
        tt.onsuccess = () => {
          pt(tt.result)
        }, tt.onerror = () => {
          ht(tt.error)
        }
      }))
    }

    function bt(tt) {
      return new Promise(((pt, ht) => {
        tt.oncomplete = () => {
          pt()
        }, tt.onerror = () => {
          ht(tt.error)
        }, tt.onabort = () => {
          var pt;
          ht(null !== (pt = tt.error) && void 0 !== pt ? pt : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function Ut(tt) {
      return IDBKeyRange.bound([tt], [tt, []])
    }

    function Gt(tt, pt) {
      return IDBKeyRange.bound([tt, pt], [tt, pt, []])
    }
    class et {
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
      putRecording(tt) {
        this.write(["recordings"], (pt => {
          pt.objectStore("recordings").put(tt)
        }))
      }
      putVideoSequence(tt, pt, ht) {
        this.write(["recordings", "videoSequences"], (Lt => {
          Lt.objectStore("recordings").put(tt), Lt.objectStore("videoSequences").put({
            recordingId: tt.recordingId,
            segmentId: pt,
            sequence: ht
          })
        }))
      }
      appendVideo(tt, pt) {
        this.write(["videoHeaders", "videoChunks"], (ht => {
          ht.objectStore("videoHeaders").put(tt);
          const Lt = ht.objectStore("videoChunks");
          for (const tt of pt) Lt.put(tt)
        }))
      }
      putVideoProgress(tt, pt) {
        this.write(["videoProgress", "videoChunks"], (ht => {
          if (ht.objectStore("videoProgress").put(tt), pt > 0) {
            const {
              recordingId: Lt,
              segmentId: Rt
            } = tt;
            ht.objectStore("videoChunks").delete(IDBKeyRange.bound([Lt, Rt, 0], [Lt, Rt, pt], !1, !0))
          }
        }))
      }
      removeVideoChunks(tt, pt) {
        this.write(["videoChunks"], (ht => {
          ht.objectStore("videoChunks").delete(Gt(tt, pt))
        }))
      }
      removeVideo(tt, pt) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (ht => {
          ht.objectStore("videoHeaders").delete([tt, pt]), ht.objectStore("videoChunks").delete(Gt(tt, pt)), ht.objectStore("videoSequences").delete([tt, pt]), ht.objectStore("videoProgress").delete([tt, pt])
        }))
      }
      putTelemetry(tt) {
        this.write(["telemetry"], (pt => {
          pt.objectStore("telemetry").put(tt)
        }))
      }
      removeTelemetry(tt, pt) {
        this.write(["telemetry"], (ht => {
          ht.objectStore("telemetry").delete([tt, pt])
        }))
      }
      putDom(tt) {
        this.write(["dom"], (pt => {
          pt.objectStore("dom").put(tt)
        }))
      }
      queueDom(tt, pt, ht) {
        this.write(["recordings", "dom", "domTail"], (Lt => {
          Lt.objectStore("recordings").put(tt), Lt.objectStore("dom").put(pt), Lt.objectStore("domTail").delete(Gt(pt.recordingId, ht))
        }), (Lt => {
          console.warn(`Session replay couldn't journal page recording chunk ${pt.sequence}; a closing tab may lose it.`, Lt), this.write(["recordings", "domTail"], (Lt => {
            Lt.objectStore("recordings").put(tt), Lt.objectStore("domTail").delete(Gt(pt.recordingId, ht))
          }))
        }))
      }
      putDomTail(tt) {
        this.tailRecordings.add(tt.recordingId), this.write(["domTail"], (pt => {
          pt.objectStore("domTail").put(tt)
        }))
      }
      removeDomTail(tt, pt) {
        this.write(["domTail"], (ht => {
          ht.objectStore("domTail").delete(Gt(tt, pt))
        }))
      }
      removeDom(tt, pt) {
        this.write(["dom"], (ht => {
          ht.objectStore("dom").delete([tt, pt])
        }))
      }
      putTimeline(tt) {
        this.write(["timeline"], (pt => {
          pt.objectStore("timeline").put(tt)
        }))
      }
      removeTimeline(tt, pt) {
        0 !== pt.length && this.write(["timeline"], (ht => {
          const Lt = ht.objectStore("timeline");
          for (const Rt of pt) Lt.delete([tt, Rt])
        }))
      }
      async listRecordings() {
        const tt = await this.open();
        return await At(tt.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(tt) {
        const pt = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          ht = Ut(tt.recordingId),
          Lt = tt => At(pt.objectStore(tt).getAll(ht)),
          [Rt, bt, Gt, et, kt, mt, Tt, Ot] = await Promise.all([Lt("videoHeaders"), Lt("videoChunks"), Lt("videoSequences"), Lt("videoProgress"), Lt("telemetry"), Lt("dom"), Lt("domTail"), Lt("timeline")]);
        return {
          recording: tt,
          telemetry: kt,
          dom: mt,
          domTails: Tt,
          timeline: Ot,
          video: Rt.map((tt => {
            var pt, ht, Lt;
            return {
              header: tt,
              sequence: null !== (pt = null === (ht = Gt.find((pt => pt.segmentId === tt.segmentId))) || void 0 === ht ? void 0 : ht.sequence) && void 0 !== pt ? pt : null,
              progress: null !== (Lt = et.find((pt => pt.segmentId === tt.segmentId))) && void 0 !== Lt ? Lt : null,
              chunks: bt.filter((pt => pt.segmentId === tt.segmentId))
            }
          }))
        }
      }
      async deleteRecording(tt) {
        const pt = (await this.open()).transaction([...Rt], "readwrite");
        pt.objectStore("recordings").delete(tt);
        for (const ht of Rt.slice(1)) pt.objectStore(ht).delete(Ut(tt));
        await bt(pt)
      }
      async forgetSent(tt, pt) {
        const ht = (await this.open()).transaction([...Rt], "readwrite"),
          {
            recordingId: Lt
          } = tt;
        ht.objectStore("recordings").put(tt);
        for (const Rt of pt.videoSegmentIds) ht.objectStore("videoHeaders").delete([Lt, Rt]), ht.objectStore("videoChunks").delete(Gt(Lt, Rt)), ht.objectStore("videoSequences").delete([Lt, Rt]), ht.objectStore("videoProgress").delete([Lt, Rt]);
        for (const Rt of pt.telemetrySequences) ht.objectStore("telemetry").delete([Lt, Rt]);
        for (const Rt of pt.domSequences) ht.objectStore("dom").delete([Lt, Rt]);
        for (const Rt of pt.domTailChunks) ht.objectStore("domTail").delete(Gt(Lt, Rt));
        for (const Rt of pt.timelineUuids) ht.objectStore("timeline").delete([Lt, Rt]);
        await bt(ht)
      }
      write(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt => {
          this.fail(tt)
        };
        if (this.failed) return;
        const Lt = Lt => {
          try {
            var Rt;
            const At = Lt.transaction(tt, "readwrite");
            pt(At), null === (Rt = At.commit) || void 0 === Rt || Rt.call(At), bt(At).catch(ht)
          } catch (At) {
            ht(At)
          }
        };
        null === this.db ? this.open().then(Lt, (tt => {
          this.fail(tt)
        })) : Lt(this.db)
      }
      fail(tt) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", tt), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const tt = tt => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", tt)
        };
        try {
          const pt = this.db.transaction(["domTail"], "readwrite");
          for (const tt of this.tailRecordings) pt.objectStore("domTail").delete(Ut(tt));
          bt(pt).catch(tt)
        } catch (pt) {
          tt(pt)
        }
      }
      open() {
        return this.opening ??= new Promise(((tt, pt) => {
          const ht = indexedDB.open(Lt.m, 5);
          ht.onupgradeneeded = tt => {
            const pt = ht.result;
            tt.oldVersion < 1 && (pt.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), pt.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), pt.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), pt.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), pt.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), tt.oldVersion < 2 && pt.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), tt.oldVersion < 3 && pt.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), tt.oldVersion < 4 && pt.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), pt.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let Rt = !1;
          ht.onblocked = () => {
            Rt = !0, pt(new Error("An older tab holds the upload journal at an earlier version"))
          }, ht.onsuccess = () => {
            Rt ? ht.result.close() : (this.db = ht.result, this.db.onversionchange = () => {
              var tt;
              this.dropTails(), null === (tt = this.db) || void 0 === tt || tt.close(), this.db = null, this.opening = null
            }, tt(ht.result))
          }, ht.onerror = () => {
            pt(ht.error)
          }
        })), this.opening
      }
    }
  },
  44321: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt,
      c: () => At,
      e: () => Ut
    });
    var Lt = ht(44301);
    const Rt = new TextEncoder;

    function At(tt, pt) {
      return new Blob([Rt.encode(`${JSON.stringify(tt)}\n`), pt], {
        type: "text/plain"
      })
    }
    class bt {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = tt, this.relay = pt, this.nowMs = ht, this.refused = !1, this.skipUntilMs = 0
      }
      async send(tt, pt, ht, Rt, bt) {
        if (this.goesDirect(pt, ht)) return null;
        const Ut = At({
            token: this.token,
            contentType: ht,
            target: tt
          }, pt),
          Gt = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Ut,
            signal: Rt
          };
        let et;
        try {
          const tt = pt.byteLength <= Lt.d ? await Lt.e.fetch(this.relay.url, Gt, Ut.size, ht) : await fetch(this.relay.url, Gt);
          if (!tt.ok) throw new Error(`HTTP ${tt.status}`);
          if (et = await tt.json(), "refused" !== et.outcome && ("forwarded" !== et.outcome || !Number.isInteger(et.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(et)}`)
        } catch (kt) {
          if (!0 === (null === bt || void 0 === bt ? void 0 : bt.aborted)) throw kt;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", kt), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === et.outcome ? (console.info(`Session replay's part joiner refused to relay (${et.reason}); uploading straight to storage.`), this.refused = !0, null) : et.status
      }
      beacon(tt, pt, ht, Lt) {
        if (this.goesDirect(pt, ht)) return null;
        const Rt = At({
          token: this.token,
          contentType: ht,
          target: tt
        }, pt);
        return Lt.sendUploadBeacon(this.relay.url, Rt, Rt.size)
      }
      goesDirect(tt, pt) {
        return this.refused || this.nowMs() < this.skipUntilMs || tt.byteLength > this.relay.maxBytes || "video/mp4" === pt
      }
    }

    function Ut(tt) {
      return void 0 === (null === tt || void 0 === tt ? void 0 : tt.relay) ? null : new bt(tt.token, tt.relay)
    }
    class Gt {
      constructor() {
        this.relays = new Map
      }
      for (tt) {
        let pt = this.relays.get(tt.recordingId);
        return void 0 === pt && (pt = Ut(tt.partJoiner), this.relays.set(tt.recordingId, pt)), pt
      }
    }
  },
  44328: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => rt,
      f: () => Ot,
      g: () => Gt
    });
    var Lt = ht(44301),
      Rt = ht(1434),
      At = ht(44325);
    const bt = 1024;

    function Ut(tt) {
      return 6e4 + Math.ceil(tt / 16384 * 1e3)
    }

    function Gt(tt, pt, ht) {
      const Rt = new FormData;
      let At = pt.byteLength + bt;
      for (const [bt, Ut] of Object.entries(tt.fields)) Rt.append(bt, Ut), At += (0, Lt.i)(bt) + (0, Lt.i)(Ut);
      return Rt.append("file", new Blob([pt], {
        type: ht
      })), {
        form: Rt,
        byteLength: At
      }
    }

    function et(tt, pt, ht) {
      return new At.d(`Segment ${tt} failed with ${pt}${null===ht?"":` (${ht})`}`, pt, ht)
    }

    function kt(tt) {
      if (tt < 200 || tt > 299) throw et("POST", tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function mt(tt, pt) {
      if ((tt < 200 || tt > 299) && (!pt || 412 !== tt)) throw et("PUT", tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function Tt(tt) {
      var pt, ht;
      if (tt.ok) return null;
      let Lt;
      try {
        Lt = await tt.text()
      } catch (Rt) {
        return console.warn("Session replay couldn't read storage's error answer", Rt), null
      }
      return null !== (pt = null === (ht = /<Code>([^<]+)<\/Code>/.exec(Lt)) || void 0 === ht ? void 0 : ht[1]) && void 0 !== pt ? pt : null
    }
    class Ot {
      constructor(tt) {
        var pt;
        let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = tt, this.deadline = void 0, this.relay = void 0, this.deadline = ht.deadline, this.relay = null !== (pt = ht.relay) && void 0 !== pt ? pt : null
      }
      requestPutUrl(tt) {
        return this.presign(tt)
      }
      requestPostTargets(tt) {
        return this.presign(tt)
      }
      async presign(tt) {
        const pt = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(tt),
          signal: this.signal(6e4)
        });
        if (!pt.ok) throw new At.d(`Segment presign failed with ${pt.status}`, pt.status);
        return await pt.json()
      }
      async put(tt, pt, ht, Rt) {
        const At = await this.sendThroughRelay({
          method: "PUT",
          url: tt,
          ifNoneMatch: Rt
        }, pt, ht);
        if (null !== At) return void mt(At, Rt);
        const bt = {
            method: "PUT",
            headers: {
              "Content-Type": ht,
              ...Rt ? {
                "If-None-Match": "*"
              } : {}
            },
            body: pt,
            signal: this.signal(Ut(pt.byteLength))
          },
          Gt = pt.byteLength <= Lt.d ? await Lt.e.fetch(tt, bt, pt.byteLength, ht) : await fetch(tt, bt);
        mt(Gt.status, Rt, await Tt(Gt))
      }
      async post(tt, pt, ht) {
        const Rt = await this.sendThroughRelay({
          method: "POST",
          url: tt.url,
          fields: tt.fields
        }, pt, ht);
        if (null !== Rt) return void kt(Rt);
        const {
          form: At,
          byteLength: bt
        } = Gt(tt, pt, ht), et = {
          method: "POST",
          body: At,
          signal: this.signal(Ut(bt))
        }, mt = bt <= Lt.d ? await Lt.e.fetch(tt.url, et, bt, ht) : await fetch(tt.url, et);
        kt(mt.status, await Tt(mt))
      }
      async sendThroughRelay(tt, pt, ht) {
        return null === this.relay ? null : await this.relay.send(tt, pt, ht, this.signal(Ut(pt.byteLength)), this.deadline)
      }
      signal(tt) {
        const pt = (0, Rt.t)(tt);
        return void 0 === this.deadline ? pt : (0, Rt.j)([this.deadline, pt])
      }
    }
    class rt {
      async requestPutUrl(tt) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(tt) {
        return {
          targets: Array.from({
            length: tt.parts.count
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
  44265: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt
    });
    var Lt = ht(39649),
      Rt = ht.n(Lt);

    function At() {
      return Rt()('(()=>{var tt={12:(tt,pt,ht)=>{function Lt(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Rt(tt){return tt instanceof Uint8Array&&(!Lt()||!Buffer.isBuffer(tt))}function At(tt){return tt instanceof ArrayBuffer}function bt(tt){return!!Lt()&&Buffer.isBuffer(tt)}var Ut=ht(14).d,Gt=ht(23).d,et="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";pt.e=function(tt){if(!Rt(tt)&&!At(tt)&&!bt(tt))throw new TypeError(et);var pt=!1,ht=!1;Rt(tt)?pt=!0:At(tt)&&(ht=!0,tt=new Uint8Array(tt));var Lt,Ut,kt,mt=new Gt(tt),Tt=mt.maxCompressedLength();if(pt?(Lt=new Uint8Array(Tt),kt=mt.compressToBuffer(Lt)):ht?(Lt=new ArrayBuffer(Tt),Ut=new Uint8Array(Lt),kt=mt.compressToBuffer(Ut)):(Lt=Buffer.alloc(Tt),kt=mt.compressToBuffer(Lt)),!Lt.slice){var Ot=new Uint8Array(Array.prototype.slice.call(Lt,0,kt));if(pt)return Ot;if(ht)return Ot.buffer;throw new Error("Not implemented")}return Lt.slice(0,kt)}},23:(tt,pt)=>{var ht=new Array(15);function Lt(tt,pt){return 506832829*tt>>>pt}function Rt(tt,pt){return tt[pt]+(tt[pt+1]<<8)+(tt[pt+2]<<16)+(tt[pt+3]<<24)}function At(tt,pt,ht){return tt[pt]===tt[ht]&&tt[pt+1]===tt[ht+1]&&tt[pt+2]===tt[ht+2]&&tt[pt+3]===tt[ht+3]}function bt(tt,pt,ht,Lt,Rt){return ht<=60?(Lt[Rt]=ht-1<<2,Rt+=1):ht<256?(Lt[Rt]=240,Lt[Rt+1]=ht-1,Rt+=2):(Lt[Rt]=244,Lt[Rt+1]=ht-1&255,Lt[Rt+2]=ht-1>>>8,Rt+=3),function(tt,pt,ht,Lt,Rt){var At;for(At=0;At<Rt;At++)ht[Lt+At]=tt[pt+At]}(tt,pt,Lt,Rt,ht),Rt+ht}function Ut(tt,pt,ht,Lt){return Lt<12&&ht<2048?(tt[pt]=1+(Lt-4<<2)+(ht>>>8<<5),tt[pt+1]=255&ht,pt+2):(tt[pt]=2+(Lt-1<<2),tt[pt+1]=255&ht,tt[pt+2]=ht>>>8,pt+3)}function Gt(tt,pt,ht,Lt){for(;Lt>=68;)pt=Ut(tt,pt,ht,64),Lt-=64;return Lt>64&&(pt=Ut(tt,pt,ht,60),Lt-=60),Ut(tt,pt,ht,Lt)}function et(tt,pt,Ut,et,kt){for(var mt=1;1<<mt<=Ut&&mt<=14;)mt+=1;var Tt=32-(mt-=1);"undefined"===typeof ht[mt]&&(ht[mt]=new Uint16Array(1<<mt));var Ot,rt=ht[mt];for(Ot=0;Ot<rt.length;Ot++)rt[Ot]=0;var ft,Kt,it,qt,ot,It,Qt,Yt,Bt,Dt,Mt=pt+Ut,Ct=pt,jt=pt,lt=!0;if(Ut>=15)for(ft=Mt-15,it=Lt(Rt(tt,pt+=1),Tt);lt;){It=32,qt=pt;do{if(Kt=it,Qt=It>>>5,It+=1,qt=(pt=qt)+Qt,pt>ft){lt=!1;break}it=Lt(Rt(tt,qt),Tt),ot=Ct+rt[Kt],rt[Kt]=pt-Ct}while(!At(tt,pt,ot));if(!lt)break;kt=bt(tt,jt,pt-jt,et,kt);do{for(Yt=pt,Bt=4;pt+Bt<Mt&&tt[pt+Bt]===tt[ot+Bt];)Bt+=1;if(pt+=Bt,kt=Gt(et,kt,Yt-ot,Bt),jt=pt,pt>=ft){lt=!1;break}rt[Lt(Rt(tt,pt-1),Tt)]=pt-1-Ct,ot=Ct+rt[Dt=Lt(Rt(tt,pt),Tt)],rt[Dt]=pt-Ct}while(At(tt,pt,ot));if(!lt)break;it=Lt(Rt(tt,pt+=1),Tt)}return jt<Mt&&(kt=bt(tt,jt,Mt-jt,et,kt)),kt}function kt(tt){this.array=tt}kt.prototype.maxCompressedLength=function(){var tt=this.array.length;return 32+tt+Math.floor(tt/6)},kt.prototype.compressToBuffer=function(tt){var pt,ht=this.array,Lt=ht.length,Rt=0,At=0;for(At=function(tt,pt,ht){do{pt[ht]=127&tt,(tt>>>=7)>0&&(pt[ht]+=128),ht+=1}while(tt>0);return ht}(Lt,tt,At);Rt<Lt;)At=et(ht,Rt,pt=Math.min(Lt-Rt,65536),tt,At),Rt+=pt;return At},pt.d=kt},14:(tt,pt)=>{var ht=[0,255,65535,16777215,4294967295];function Lt(tt,pt,ht,Lt,Rt){var At;for(At=0;At<Rt;At++)ht[Lt+At]=tt[pt+At]}function Rt(tt,pt,ht,Lt){var Rt;for(Rt=0;Rt<Lt;Rt++)tt[pt+Rt]=tt[pt-ht+Rt]}function At(tt){this.array=tt,this.pos=0}At.prototype.readUncompressedLength=function(){for(var tt,pt,ht=0,Lt=0;Lt<32&&this.pos<this.array.length;){if(tt=this.array[this.pos],this.pos+=1,(pt=127&tt)<<Lt>>>Lt!==pt)return-1;if(ht|=pt<<Lt,tt<128)return ht;Lt+=7}return-1},At.prototype.uncompressToBuffer=function(tt){for(var pt,At,bt,Ut,Gt=this.array,et=Gt.length,kt=this.pos,mt=0;kt<Gt.length;)if(pt=Gt[kt],kt+=1,0===(3&pt)){if((At=1+(pt>>>2))>60){if(kt+3>=et)return!1;bt=At-60,At=1+((At=Gt[kt]+(Gt[kt+1]<<8)+(Gt[kt+2]<<16)+(Gt[kt+3]<<24))&ht[bt]),kt+=bt}if(kt+At>et)return!1;Lt(Gt,kt,tt,mt,At),kt+=At,mt+=At}else{switch(3&pt){case 1:At=4+(pt>>>2&7),Ut=Gt[kt]+(pt>>>5<<8),kt+=1;break;case 2:if(kt+1>=et)return!1;At=1+(pt>>>2),Ut=Gt[kt]+(Gt[kt+1]<<8),kt+=2;break;case 3:if(kt+3>=et)return!1;At=1+(pt>>>2),Ut=Gt[kt]+(Gt[kt+1]<<8)+(Gt[kt+2]<<16)+(Gt[kt+3]<<24),kt+=4}if(0===Ut||Ut>mt)return!1;Rt(tt,mt,Ut,At),mt+=At}return!0},pt.d=At}},pt={};var ht=function ht(Lt){var Rt=pt[Lt];if(void 0!==Rt)return Rt.exports;var At=pt[Lt]={exports:{}};return tt[Lt](At,At.exports,ht),At.exports}(12);function Lt(tt){const pt=(new TextEncoder).encode(tt);return{bytes:(0,ht.e)(pt),inflatedBytes:pt.byteLength}}const Rt=self;self.onmessage=tt=>{const{id:pt,text:ht}=tt.data,At={id:pt,...Lt(ht)};Rt.postMessage(At,[At.bytes.buffer])}})();', "Worker", void 0, ht.p + "replayDomChunk.worker.156a0048.worker.js")
    }
    class bt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = tt, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(tt) {
        return new Promise(((pt, ht) => {
          var Lt;
          const Rt = null !== (Lt = this.worker) && void 0 !== Lt ? Lt : this.start();
          if (null === Rt) return void ht(this.failure);
          const At = this.nextId++;
          this.waiting.set(At, {
            resolve: pt,
            reject: ht
          });
          const bt = {
            id: At,
            text: tt
          };
          Rt.postMessage(bt), this.watchdog ??= this.startWatchdog()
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
          this.worker = new At
        } catch (tt) {
          return this.broke(`didn't start: ${String(tt)}`), null
        }
        return this.worker.onmessage = tt => {
          const {
            id: pt,
            bytes: ht,
            inflatedBytes: Lt
          } = tt.data, Rt = this.waiting.get(pt);
          this.waiting.delete(pt), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Rt || void 0 === Rt || Rt.resolve({
            bytes: ht,
            inflatedBytes: Lt
          })
        }, this.worker.onerror = tt => {
          this.broke(tt.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const tt = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - tt > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(tt) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${tt}`), this.fail(new Error(`page recording worker failed: ${tt}`))
      }
      fail(tt) {
        var pt;
        this.failure ??= tt, this.stopWatchdog(), null === (pt = this.worker) || void 0 === pt || pt.terminate(), this.worker = null;
        for (const {
            reject: ht
          }
          of this.waiting.values()) ht(tt);
        this.waiting.clear()
      }
    }
  },
  44247: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt
    });
    var Lt = ht(44250);

    function Rt(tt) {
      const pt = (new TextEncoder).encode(tt);
      return {
        bytes: (0, Lt.d)(pt),
        inflatedBytes: pt.byteLength
      }
    }
  },
  44270: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    const Lt = 20;
    let Rt = Date.now() - performance.now();

    function At() {
      const tt = performance.now(),
        pt = Date.now();
      return Math.abs(pt - (tt + Rt)) > Lt && (Rt = pt - tt), tt + Rt
    }
  },
  44279: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt
    });
    var Lt = ht(44286),
      Rt = ht(44293),
      At = ht(1429);

    function bt() {
      return {
        segmentUploadUrl: `${At.clientSideServerUrls.indexUrl}${Lt.o}`,
        manifestUrl: `${At.clientSideServerUrls.indexUrl}${Lt.k}`,
        timeline: {
          url: `${At.clientSideServerUrls.indexUrl}${Rt.m}`,
          maxEvents: Rt.h,
          maxBodyBytes: Rt.d
        }
      }
    }
  },
  44301: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      e: () => bt,
      i: () => At
    });
    var Lt = ht(2052);
    const Rt = 32768;

    function At(tt) {
      return (new TextEncoder).encode(tt).byteLength
    }
    const bt = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(tt, pt, ht, Rt, At) {
        if (this.inFlightBytes + ht > 49152) return await fetch(tt, pt);
        this.inFlightBytes += ht, this.countLabel(Rt, 1), null === At || void 0 === At || At(!0);
        const bt = () => {
          this.inFlightBytes -= ht, this.countLabel(Rt, -1)
        };
        let Ut;
        try {
          Ut = await fetch(tt, {
            ...pt,
            keepalive: !0
          })
        } catch (et) {
          var Gt;
          if (bt(), null !== (Gt = pt.signal) && void 0 !== Gt && Gt.aborted || (0, Lt.c)()) throw et;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", et), null === At || void 0 === At || At(!1), await fetch(tt, pt)
        }
        return bt(), Ut
      }
      isInFlight(tt) {
        var pt;
        return (null !== (pt = this.inFlightLabels.get(tt)) && void 0 !== pt ? pt : 0) > 0
      }
      sendBeacon(tt, pt) {
        const ht = At(pt);
        return !(this.inFlightBytes + ht > 57344) && this.beaconSent(navigator.sendBeacon(tt, new Blob([pt], {
          type: "text/plain"
        })), ht)
      }
      sendUploadBeacon(tt, pt, ht) {
        return !(this.inFlightBytes + ht > 40960) && this.beaconSent(navigator.sendBeacon(tt, pt), ht)
      }
      countLabel(tt, pt) {
        var ht;
        void 0 !== tt && this.inFlightLabels.set(tt, (null !== (ht = this.inFlightLabels.get(tt)) && void 0 !== ht ? ht : 0) + pt)
      }
      beaconSent(tt, pt) {
        return tt && (this.inFlightBytes += pt, setTimeout((() => {
          this.inFlightBytes -= pt
        }), 1e4)), tt
      }
    }
  },
  44310: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt
    });
    var Lt = ht(44301),
      Rt = ht(1434);
    const At = 6e4;
    async function bt(tt, pt) {
      const ht = JSON.stringify(pt);
      try {
        const pt = await Lt.e.fetch(tt, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: ht,
          signal: (0, Rt.t)(At)
        }, (0, Lt.i)(ht));
        return await async function(tt) {
          if (!tt.ok) return 413 === tt.status ? "refused" : "retryLater";
          const pt = await tt.json();
          return "rejected" in pt ? (console.warn(`Session replay manifest refused: ${pt.reason}`), pt.retryable ? "retryLater" : "refused") : "uploaded"
        }(pt)
      } catch (bt) {
        return console.warn("Session replay manifest upload failed.", bt), "retryLater"
      }
    }
  },
  44314: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut,
      e: () => Gt
    });
    var Lt = ht(44301);
    const Rt = 16384,
      At = 100,
      bt = (0, Lt.i)(',"domSegments":[]');

    function Ut(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rt;
      const {
        domSegments: Ut,
        ...Gt
      } = tt.manifest, et = () => ({
        ...tt,
        manifest: {
          ...Gt,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), kt = (0, Lt.i)(JSON.stringify(et())), mt = [];
      let Tt = {
          request: et(),
          items: []
        },
        Ot = kt;
      const rt = (tt, pt) => {
          var ht;
          return "domSegments" === pt ? null !== (ht = tt.manifest.domSegments) && void 0 !== ht ? ht : [] : "creatorGrants" === pt ? tt.creatorGrants : tt.manifest[pt]
        },
        ft = (tt, pt, ht) => ht + (tt.length > 0 ? 1 : "domSegments" === pt.list ? bt : 0);
      for (const Rt of pt) {
        const tt = (0, Lt.i)(JSON.stringify(Rt.value));
        let pt = rt(Tt.request, Rt.list);
        Tt.items.length > 0 && (Ot + ft(pt, Rt, tt) > ht || pt.length >= At) && (mt.push(Tt), Tt = {
          request: et(),
          items: []
        }, Ot = kt, pt = rt(Tt.request, Rt.list)), Ot += ft(pt, Rt, tt), "domSegments" === Rt.list && (Tt.request.manifest.domSegments = pt), pt.push(Rt.value), Tt.items.push(Rt)
      }
      return mt.push(Tt), mt
    }

    function Gt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt;
      return Ut(tt, function(tt) {
        var pt;
        return [...tt.creatorGrants.map((tt => ({
          list: "creatorGrants",
          value: tt
        }))), ...tt.manifest.games.map((tt => ({
          list: "games",
          value: tt
        }))), ...tt.manifest.videoSegments.map((tt => ({
          list: "videoSegments",
          value: tt
        }))), ...tt.manifest.telemetrySegments.map((tt => ({
          list: "telemetrySegments",
          value: tt
        }))), ...(null !== (pt = tt.manifest.domSegments) && void 0 !== pt ? pt : []).map((tt => ({
          list: "domSegments",
          value: tt
        })))]
      }(tt), pt).map((tt => {
        let {
          request: pt
        } = tt;
        return pt
      }))
    }
  },
  44325: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    class Lt extends Error {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(tt), this.status = pt, this.storageCode = ht
      }
    }
  },
  44293: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      h: () => At,
      j: () => bt,
      k: () => Ut,
      m: () => Lt
    });
    const Lt = "/index/replay/timeline",
      Rt = 102400,
      At = 100,
      bt = 64,
      Ut = 32768
  },
  44286: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut,
      h: () => Gt,
      k: () => Rt,
      n: () => At,
      o: () => Lt,
      s: () => bt
    });
    const Lt = "/index/replay/segment-upload-url",
      Rt = "/index/replay/manifest";
    const At = 65536;

    function bt(tt) {
      return {
        count: Math.ceil(tt.segmentDurationMs / tt.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * tt.bitrate / 8 * (tt.partDurationMs / 1e3)) + 32768
      }
    }
    const Ut = 24576,
      Gt = (Math.ceil(Ut / 3), 432e5)
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);