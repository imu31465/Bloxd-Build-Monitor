export const id = 283;
export const ids = [283];
export const modules = {
  41327: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Ct
    });
    var dt = bt(5442);
    const qt = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];

    function Kt(tt) {
      return new Promise(((jt, bt) => {
        tt.onsuccess = () => {
          jt(tt.result)
        }, tt.onerror = () => {
          bt(tt.error)
        }
      }))
    }

    function Wt(tt) {
      return new Promise(((jt, bt) => {
        tt.oncomplete = () => {
          jt()
        }, tt.onerror = () => {
          bt(tt.error)
        }, tt.onabort = () => {
          var jt;
          bt(null !== (jt = tt.error) && void 0 !== jt ? jt : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function Dt(tt) {
      return IDBKeyRange.bound([tt], [tt, []])
    }

    function Qt(tt, jt) {
      return IDBKeyRange.bound([tt, jt], [tt, jt, []])
    }
    class Ct {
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
        this.write(["recordings"], (jt => {
          jt.objectStore("recordings").put(tt)
        }))
      }
      putVideoSequence(tt, jt, bt) {
        this.write(["recordings", "videoSequences"], (dt => {
          dt.objectStore("recordings").put(tt), dt.objectStore("videoSequences").put({
            recordingId: tt.recordingId,
            segmentId: jt,
            sequence: bt
          })
        }))
      }
      appendVideo(tt, jt) {
        this.write(["videoHeaders", "videoChunks"], (bt => {
          bt.objectStore("videoHeaders").put(tt);
          const dt = bt.objectStore("videoChunks");
          for (const tt of jt) dt.put(tt)
        }))
      }
      putVideoProgress(tt, jt) {
        this.write(["videoProgress", "videoChunks"], (bt => {
          if (bt.objectStore("videoProgress").put(tt), jt > 0) {
            const {
              recordingId: dt,
              segmentId: qt
            } = tt;
            bt.objectStore("videoChunks").delete(IDBKeyRange.bound([dt, qt, 0], [dt, qt, jt], !1, !0))
          }
        }))
      }
      removeVideoChunks(tt, jt) {
        this.write(["videoChunks"], (bt => {
          bt.objectStore("videoChunks").delete(Qt(tt, jt))
        }))
      }
      removeVideo(tt, jt) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (bt => {
          bt.objectStore("videoHeaders").delete([tt, jt]), bt.objectStore("videoChunks").delete(Qt(tt, jt)), bt.objectStore("videoSequences").delete([tt, jt]), bt.objectStore("videoProgress").delete([tt, jt])
        }))
      }
      putTelemetry(tt) {
        this.write(["telemetry"], (jt => {
          jt.objectStore("telemetry").put(tt)
        }))
      }
      removeTelemetry(tt, jt) {
        this.write(["telemetry"], (bt => {
          bt.objectStore("telemetry").delete([tt, jt])
        }))
      }
      putDom(tt) {
        this.write(["dom"], (jt => {
          jt.objectStore("dom").put(tt)
        }))
      }
      queueDom(tt, jt, bt) {
        this.write(["recordings", "dom", "domTail"], (dt => {
          dt.objectStore("recordings").put(tt), dt.objectStore("dom").put(jt), dt.objectStore("domTail").delete(Qt(jt.recordingId, bt))
        }), (dt => {
          console.warn(`Session replay couldn't journal page recording chunk ${jt.sequence}; a closing tab may lose it.`, dt), this.write(["recordings", "domTail"], (dt => {
            dt.objectStore("recordings").put(tt), dt.objectStore("domTail").delete(Qt(jt.recordingId, bt))
          }))
        }))
      }
      putDomTail(tt) {
        this.tailRecordings.add(tt.recordingId), this.write(["domTail"], (jt => {
          jt.objectStore("domTail").put(tt)
        }))
      }
      removeDomTail(tt, jt) {
        this.write(["domTail"], (bt => {
          bt.objectStore("domTail").delete(Qt(tt, jt))
        }))
      }
      removeDom(tt, jt) {
        this.write(["dom"], (bt => {
          bt.objectStore("dom").delete([tt, jt])
        }))
      }
      async listRecordings() {
        const tt = await this.open();
        return await Kt(tt.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(tt) {
        const jt = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
          bt = Dt(tt.recordingId),
          dt = tt => Kt(jt.objectStore(tt).getAll(bt)),
          [qt, Wt, Qt, Ct, Jt, Vt, pt] = await Promise.all([dt("videoHeaders"), dt("videoChunks"), dt("videoSequences"), dt("videoProgress"), dt("telemetry"), dt("dom"), dt("domTail")]);
        return {
          recording: tt,
          telemetry: Jt,
          dom: Vt,
          domTails: pt,
          video: qt.map((tt => {
            var jt, bt, dt;
            return {
              header: tt,
              sequence: null !== (jt = null === (bt = Qt.find((jt => jt.segmentId === tt.segmentId))) || void 0 === bt ? void 0 : bt.sequence) && void 0 !== jt ? jt : null,
              progress: null !== (dt = Ct.find((jt => jt.segmentId === tt.segmentId))) && void 0 !== dt ? dt : null,
              chunks: Wt.filter((jt => jt.segmentId === tt.segmentId))
            }
          }))
        }
      }
      async deleteRecording(tt) {
        const jt = (await this.open()).transaction([...qt], "readwrite");
        jt.objectStore("recordings").delete(tt);
        for (const bt of qt.slice(1)) jt.objectStore(bt).delete(Dt(tt));
        await Wt(jt)
      }
      async forgetSent(tt, jt) {
        const bt = (await this.open()).transaction([...qt], "readwrite"),
          {
            recordingId: dt
          } = tt;
        bt.objectStore("recordings").put(tt);
        for (const qt of jt.videoSegmentIds) bt.objectStore("videoHeaders").delete([dt, qt]), bt.objectStore("videoChunks").delete(Qt(dt, qt)), bt.objectStore("videoSequences").delete([dt, qt]), bt.objectStore("videoProgress").delete([dt, qt]);
        for (const qt of jt.telemetrySequences) bt.objectStore("telemetry").delete([dt, qt]);
        for (const qt of jt.domSequences) bt.objectStore("dom").delete([dt, qt]);
        for (const qt of jt.domTailChunks) bt.objectStore("domTail").delete(Qt(dt, qt));
        await Wt(bt)
      }
      write(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt => {
          this.fail(tt)
        };
        if (this.failed) return;
        const dt = dt => {
          try {
            var qt;
            const Kt = dt.transaction(tt, "readwrite");
            jt(Kt), null === (qt = Kt.commit) || void 0 === qt || qt.call(Kt), Wt(Kt).catch(bt)
          } catch (Kt) {
            bt(Kt)
          }
        };
        null === this.db ? this.open().then(dt, (tt => {
          this.fail(tt)
        })) : dt(this.db)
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
          const jt = this.db.transaction(["domTail"], "readwrite");
          for (const tt of this.tailRecordings) jt.objectStore("domTail").delete(Dt(tt));
          Wt(jt).catch(tt)
        } catch (jt) {
          tt(jt)
        }
      }
      open() {
        return this.opening ??= new Promise(((tt, jt) => {
          const bt = indexedDB.open(dt.k, 4);
          bt.onupgradeneeded = tt => {
            const jt = bt.result;
            tt.oldVersion < 1 && (jt.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), jt.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), jt.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), jt.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), jt.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), tt.oldVersion < 2 && jt.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), tt.oldVersion < 3 && jt.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), jt.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            })
          };
          let qt = !1;
          bt.onblocked = () => {
            qt = !0, jt(new Error("An older tab holds the upload journal at an earlier version"))
          }, bt.onsuccess = () => {
            qt ? bt.result.close() : (this.db = bt.result, this.db.onversionchange = () => {
              var tt;
              this.dropTails(), null === (tt = this.db) || void 0 === tt || tt.close(), this.db = null, this.opening = null
            }, tt(bt.result))
          }, bt.onerror = () => {
            jt(bt.error)
          }
        })), this.opening
      }
    }
  },
  41277: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Qt,
      g: () => Kt,
      h: () => Dt
    });
    var dt = bt(41274);
    const qt = new TextEncoder;

    function Kt(tt, jt) {
      return new Blob([qt.encode(`${JSON.stringify(tt)}\n`), jt], {
        type: "text/plain"
      })
    }
    class Wt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = tt, this.relay = jt, this.nowMs = bt, this.refused = !1, this.skipUntilMs = 0
      }
      async send(tt, jt, bt, qt, Wt) {
        if (this.goesDirect(jt, bt)) return null;
        const Dt = Kt({
            token: this.token,
            contentType: bt,
            target: tt
          }, jt),
          Qt = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Dt,
            signal: qt
          };
        let Ct;
        try {
          const tt = jt.byteLength <= dt.d ? await dt.e.fetch(this.relay.url, Qt, Dt.size, bt) : await fetch(this.relay.url, Qt);
          if (!tt.ok) throw new Error(`HTTP ${tt.status}`);
          if (Ct = await tt.json(), "refused" !== Ct.outcome && ("forwarded" !== Ct.outcome || !Number.isInteger(Ct.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Ct)}`)
        } catch (Jt) {
          if (!0 === (null === Wt || void 0 === Wt ? void 0 : Wt.aborted)) throw Jt;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Jt), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === Ct.outcome ? (console.info(`Session replay's part joiner refused to relay (${Ct.reason}); uploading straight to storage.`), this.refused = !0, null) : Ct.status
      }
      beacon(tt, jt, bt, dt) {
        if (this.goesDirect(jt, bt)) return null;
        const qt = Kt({
          token: this.token,
          contentType: bt,
          target: tt
        }, jt);
        return dt.sendUploadBeacon(this.relay.url, qt, qt.size)
      }
      goesDirect(tt, jt) {
        return this.refused || this.nowMs() < this.skipUntilMs || tt.byteLength > this.relay.maxBytes || "video/mp4" === jt
      }
    }

    function Dt(tt) {
      return void 0 === (null === tt || void 0 === tt ? void 0 : tt.relay) ? null : new Wt(tt.token, tt.relay)
    }
    class Qt {
      constructor() {
        this.relays = new Map
      }
      for (tt) {
        let jt = this.relays.get(tt.recordingId);
        return void 0 === jt && (jt = Dt(tt.partJoiner), this.relays.set(tt.recordingId, jt)), jt
      }
    }
  },
  41305: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Tt,
      e: () => It,
      g: () => Qt
    });
    var dt = bt(41274),
      qt = bt(1226),
      Kt = bt(41284);
    const Wt = 1024;

    function Dt(tt) {
      return 6e4 + Math.ceil(tt / 16384 * 1e3)
    }

    function Qt(tt, jt, bt) {
      const qt = new FormData;
      let Kt = jt.byteLength + Wt;
      for (const [Wt, Dt] of Object.entries(tt.fields)) qt.append(Wt, Dt), Kt += (0, dt.g)(Wt) + (0, dt.g)(Dt);
      return qt.append("file", new Blob([jt], {
        type: bt
      })), {
        form: qt,
        byteLength: Kt
      }
    }

    function Ct(tt, jt, bt) {
      return new Kt.e(`Segment ${tt} failed with ${jt}${null===bt?"":` (${bt})`}`, jt, bt)
    }

    function Jt(tt) {
      if (tt < 200 || tt > 299) throw Ct("POST", tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Vt(tt, jt) {
      if ((tt < 200 || tt > 299) && (!jt || 412 !== tt)) throw Ct("PUT", tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function pt(tt) {
      var jt, bt;
      if (tt.ok) return null;
      let dt;
      try {
        dt = await tt.text()
      } catch (qt) {
        return console.warn("Session replay couldn't read storage's error answer", qt), null
      }
      return null !== (jt = null === (bt = /<Code>([^<]+)<\/Code>/.exec(dt)) || void 0 === bt ? void 0 : bt[1]) && void 0 !== jt ? jt : null
    }
    class It {
      constructor(tt) {
        var jt;
        let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = tt, this.deadline = void 0, this.relay = void 0, this.deadline = bt.deadline, this.relay = null !== (jt = bt.relay) && void 0 !== jt ? jt : null
      }
      requestPutUrl(tt) {
        return this.presign(tt)
      }
      requestPostTargets(tt) {
        return this.presign(tt)
      }
      async presign(tt) {
        const jt = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(tt),
          signal: this.signal(6e4)
        });
        if (!jt.ok) throw new Kt.e(`Segment presign failed with ${jt.status}`, jt.status);
        return await jt.json()
      }
      async put(tt, jt, bt, qt) {
        const Kt = await this.sendThroughRelay({
          method: "PUT",
          url: tt,
          ifNoneMatch: qt
        }, jt, bt);
        if (null !== Kt) return void Vt(Kt, qt);
        const Wt = {
            method: "PUT",
            headers: {
              "Content-Type": bt,
              ...qt ? {
                "If-None-Match": "*"
              } : {}
            },
            body: jt,
            signal: this.signal(Dt(jt.byteLength))
          },
          Qt = jt.byteLength <= dt.d ? await dt.e.fetch(tt, Wt, jt.byteLength, bt) : await fetch(tt, Wt);
        Vt(Qt.status, qt, await pt(Qt))
      }
      async post(tt, jt, bt) {
        const qt = await this.sendThroughRelay({
          method: "POST",
          url: tt.url,
          fields: tt.fields
        }, jt, bt);
        if (null !== qt) return void Jt(qt);
        const {
          form: Kt,
          byteLength: Wt
        } = Qt(tt, jt, bt), Ct = {
          method: "POST",
          body: Kt,
          signal: this.signal(Dt(Wt))
        }, Vt = Wt <= dt.d ? await dt.e.fetch(tt.url, Ct, Wt, bt) : await fetch(tt.url, Ct);
        Jt(Vt.status, await pt(Vt))
      }
      async sendThroughRelay(tt, jt, bt) {
        return null === this.relay ? null : await this.relay.send(tt, jt, bt, this.signal(Dt(jt.byteLength)), this.deadline)
      }
      signal(tt) {
        const jt = (0, qt.x)(tt);
        return void 0 === this.deadline ? jt : (0, qt.n)([this.deadline, jt])
      }
    }
    class Tt {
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
  41261: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt
    });
    var dt = bt(37523),
      qt = bt.n(dt);

    function Kt() {
      return qt()('(()=>{var tt={12:(tt,jt,bt)=>{function dt(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function qt(tt){return tt instanceof Uint8Array&&(!dt()||!Buffer.isBuffer(tt))}function Kt(tt){return tt instanceof ArrayBuffer}function Wt(tt){return!!dt()&&Buffer.isBuffer(tt)}var Dt=bt(14).b,Qt=bt(20).e,Ct="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";jt.d=function(tt){if(!qt(tt)&&!Kt(tt)&&!Wt(tt))throw new TypeError(Ct);var jt=!1,bt=!1;qt(tt)?jt=!0:Kt(tt)&&(bt=!0,tt=new Uint8Array(tt));var dt,Dt,Jt,Vt=new Qt(tt),pt=Vt.maxCompressedLength();if(jt?(dt=new Uint8Array(pt),Jt=Vt.compressToBuffer(dt)):bt?(dt=new ArrayBuffer(pt),Dt=new Uint8Array(dt),Jt=Vt.compressToBuffer(Dt)):(dt=Buffer.alloc(pt),Jt=Vt.compressToBuffer(dt)),!dt.slice){var It=new Uint8Array(Array.prototype.slice.call(dt,0,Jt));if(jt)return It;if(bt)return It.buffer;throw new Error("Not implemented")}return dt.slice(0,Jt)}},20:(tt,jt)=>{var bt=new Array(15);function dt(tt,jt){return 506832829*tt>>>jt}function qt(tt,jt){return tt[jt]+(tt[jt+1]<<8)+(tt[jt+2]<<16)+(tt[jt+3]<<24)}function Kt(tt,jt,bt){return tt[jt]===tt[bt]&&tt[jt+1]===tt[bt+1]&&tt[jt+2]===tt[bt+2]&&tt[jt+3]===tt[bt+3]}function Wt(tt,jt,bt,dt,qt){return bt<=60?(dt[qt]=bt-1<<2,qt+=1):bt<256?(dt[qt]=240,dt[qt+1]=bt-1,qt+=2):(dt[qt]=244,dt[qt+1]=bt-1&255,dt[qt+2]=bt-1>>>8,qt+=3),function(tt,jt,bt,dt,qt){var Kt;for(Kt=0;Kt<qt;Kt++)bt[dt+Kt]=tt[jt+Kt]}(tt,jt,dt,qt,bt),qt+bt}function Dt(tt,jt,bt,dt){return dt<12&&bt<2048?(tt[jt]=1+(dt-4<<2)+(bt>>>8<<5),tt[jt+1]=255&bt,jt+2):(tt[jt]=2+(dt-1<<2),tt[jt+1]=255&bt,tt[jt+2]=bt>>>8,jt+3)}function Qt(tt,jt,bt,dt){for(;dt>=68;)jt=Dt(tt,jt,bt,64),dt-=64;return dt>64&&(jt=Dt(tt,jt,bt,60),dt-=60),Dt(tt,jt,bt,dt)}function Ct(tt,jt,Dt,Ct,Jt){for(var Vt=1;1<<Vt<=Dt&&Vt<=14;)Vt+=1;var pt=32-(Vt-=1);"undefined"===typeof bt[Vt]&&(bt[Vt]=new Uint16Array(1<<Vt));var It,Tt=bt[Vt];for(It=0;It<Tt.length;It++)Tt[It]=0;var nt,ot,rt,it,Rt,zt,lt,Bt,Yt,Nt,vt=jt+Dt,Ot=jt,St=jt,Mt=!0;if(Dt>=15)for(nt=vt-15,rt=dt(qt(tt,jt+=1),pt);Mt;){zt=32,it=jt;do{if(ot=rt,lt=zt>>>5,zt+=1,it=(jt=it)+lt,jt>nt){Mt=!1;break}rt=dt(qt(tt,it),pt),Rt=Ot+Tt[ot],Tt[ot]=jt-Ot}while(!Kt(tt,jt,Rt));if(!Mt)break;Jt=Wt(tt,St,jt-St,Ct,Jt);do{for(Bt=jt,Yt=4;jt+Yt<vt&&tt[jt+Yt]===tt[Rt+Yt];)Yt+=1;if(jt+=Yt,Jt=Qt(Ct,Jt,Bt-Rt,Yt),St=jt,jt>=nt){Mt=!1;break}Tt[dt(qt(tt,jt-1),pt)]=jt-1-Ot,Rt=Ot+Tt[Nt=dt(qt(tt,jt),pt)],Tt[Nt]=jt-Ot}while(Kt(tt,jt,Rt));if(!Mt)break;rt=dt(qt(tt,jt+=1),pt)}return St<vt&&(Jt=Wt(tt,St,vt-St,Ct,Jt)),Jt}function Jt(tt){this.array=tt}Jt.prototype.maxCompressedLength=function(){var tt=this.array.length;return 32+tt+Math.floor(tt/6)},Jt.prototype.compressToBuffer=function(tt){var jt,bt=this.array,dt=bt.length,qt=0,Kt=0;for(Kt=function(tt,jt,bt){do{jt[bt]=127&tt,(tt>>>=7)>0&&(jt[bt]+=128),bt+=1}while(tt>0);return bt}(dt,tt,Kt);qt<dt;)Kt=Ct(bt,qt,jt=Math.min(dt-qt,65536),tt,Kt),qt+=jt;return Kt},jt.e=Jt},14:(tt,jt)=>{var bt=[0,255,65535,16777215,4294967295];function dt(tt,jt,bt,dt,qt){var Kt;for(Kt=0;Kt<qt;Kt++)bt[dt+Kt]=tt[jt+Kt]}function qt(tt,jt,bt,dt){var qt;for(qt=0;qt<dt;qt++)tt[jt+qt]=tt[jt-bt+qt]}function Kt(tt){this.array=tt,this.pos=0}Kt.prototype.readUncompressedLength=function(){for(var tt,jt,bt=0,dt=0;dt<32&&this.pos<this.array.length;){if(tt=this.array[this.pos],this.pos+=1,(jt=127&tt)<<dt>>>dt!==jt)return-1;if(bt|=jt<<dt,tt<128)return bt;dt+=7}return-1},Kt.prototype.uncompressToBuffer=function(tt){for(var jt,Kt,Wt,Dt,Qt=this.array,Ct=Qt.length,Jt=this.pos,Vt=0;Jt<Qt.length;)if(jt=Qt[Jt],Jt+=1,0===(3&jt)){if((Kt=1+(jt>>>2))>60){if(Jt+3>=Ct)return!1;Wt=Kt-60,Kt=1+((Kt=Qt[Jt]+(Qt[Jt+1]<<8)+(Qt[Jt+2]<<16)+(Qt[Jt+3]<<24))&bt[Wt]),Jt+=Wt}if(Jt+Kt>Ct)return!1;dt(Qt,Jt,tt,Vt,Kt),Jt+=Kt,Vt+=Kt}else{switch(3&jt){case 1:Kt=4+(jt>>>2&7),Dt=Qt[Jt]+(jt>>>5<<8),Jt+=1;break;case 2:if(Jt+1>=Ct)return!1;Kt=1+(jt>>>2),Dt=Qt[Jt]+(Qt[Jt+1]<<8),Jt+=2;break;case 3:if(Jt+3>=Ct)return!1;Kt=1+(jt>>>2),Dt=Qt[Jt]+(Qt[Jt+1]<<8)+(Qt[Jt+2]<<16)+(Qt[Jt+3]<<24),Jt+=4}if(0===Dt||Dt>Vt)return!1;qt(tt,Vt,Dt,Kt),Vt+=Kt}return!0},jt.b=Kt}},jt={};var bt=function bt(dt){var qt=jt[dt];if(void 0!==qt)return qt.exports;var Kt=jt[dt]={exports:{}};return tt[dt](Kt,Kt.exports,bt),Kt.exports}(12);function dt(tt){const jt=(new TextEncoder).encode(tt);return{bytes:(0,bt.d)(jt),inflatedBytes:jt.byteLength}}const qt=self;self.onmessage=tt=>{const{id:jt,text:bt}=tt.data,Kt={id:jt,...dt(bt)};qt.postMessage(Kt,[Kt.bytes.buffer])}})();', "Worker", void 0, bt.p + "replayDomChunk.worker.54049ab0.worker.js")
    }
    class Wt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = tt, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(tt) {
        return new Promise(((jt, bt) => {
          var dt;
          const qt = null !== (dt = this.worker) && void 0 !== dt ? dt : this.start();
          if (null === qt) return void bt(this.failure);
          const Kt = this.nextId++;
          this.waiting.set(Kt, {
            resolve: jt,
            reject: bt
          });
          const Wt = {
            id: Kt,
            text: tt
          };
          qt.postMessage(Wt), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Kt
        } catch (tt) {
          return this.broke(`didn't start: ${String(tt)}`), null
        }
        return this.worker.onmessage = tt => {
          const {
            id: jt,
            bytes: bt,
            inflatedBytes: dt
          } = tt.data, qt = this.waiting.get(jt);
          this.waiting.delete(jt), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === qt || void 0 === qt || qt.resolve({
            bytes: bt,
            inflatedBytes: dt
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
        var jt;
        this.failure ??= tt, this.stopWatchdog(), null === (jt = this.worker) || void 0 === jt || jt.terminate(), this.worker = null;
        for (const {
            reject: bt
          }
          of this.waiting.values()) bt(tt);
        this.waiting.clear()
      }
    }
  },
  41234: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    var dt = bt(41236);

    function qt(tt) {
      const jt = (new TextEncoder).encode(tt);
      return {
        bytes: (0, dt.c)(jt),
        inflatedBytes: jt.byteLength
      }
    }
  },
  41291: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    const dt = 20;
    let qt = Date.now() - performance.now();

    function Kt() {
      const tt = performance.now(),
        jt = Date.now();
      return Math.abs(jt - (tt + qt)) > dt && (qt = jt - tt), tt + qt
    }
  },
  41264: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt = bt(41270),
      qt = bt(1215);

    function Kt() {
      return {
        segmentUploadUrl: `${qt.clientSideServerUrls.indexUrl}${dt.m}`,
        manifestUrl: `${qt.clientSideServerUrls.indexUrl}${dt.h}`
      }
    }
  },
  41274: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      e: () => Kt,
      g: () => qt
    });
    const dt = 32768;

    function qt(tt) {
      return (new TextEncoder).encode(tt).byteLength
    }
    const Kt = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(tt, jt, bt, dt) {
        if (this.inFlightBytes + bt > 49152) return await fetch(tt, jt);
        this.inFlightBytes += bt, this.countLabel(dt, 1);
        const qt = () => {
          this.inFlightBytes -= bt, this.countLabel(dt, -1)
        };
        let Kt;
        try {
          Kt = await fetch(tt, {
            ...jt,
            keepalive: !0
          })
        } catch (Dt) {
          var Wt;
          if (qt(), null !== (Wt = jt.signal) && void 0 !== Wt && Wt.aborted) throw Dt;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Dt), await fetch(tt, jt)
        }
        return qt(), Kt
      }
      isInFlight(tt) {
        var jt;
        return (null !== (jt = this.inFlightLabels.get(tt)) && void 0 !== jt ? jt : 0) > 0
      }
      sendBeacon(tt, jt) {
        const bt = qt(jt);
        return !(this.inFlightBytes + bt > 57344) && this.beaconSent(navigator.sendBeacon(tt, new Blob([jt], {
          type: "text/plain"
        })), bt)
      }
      sendUploadBeacon(tt, jt, bt) {
        return !(this.inFlightBytes + bt > 40960) && this.beaconSent(navigator.sendBeacon(tt, jt), bt)
      }
      countLabel(tt, jt) {
        var bt;
        void 0 !== tt && this.inFlightLabels.set(tt, (null !== (bt = this.inFlightLabels.get(tt)) && void 0 !== bt ? bt : 0) + jt)
      }
      beaconSent(tt, jt) {
        return tt && (this.inFlightBytes += jt, setTimeout((() => {
          this.inFlightBytes -= jt
        }), 1e4)), tt
      }
    }
  },
  41295: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt
    });
    var dt = bt(41274),
      qt = bt(1226);
    const Kt = 6e4;
    async function Wt(tt, jt) {
      const bt = JSON.stringify(jt);
      try {
        const jt = await dt.e.fetch(tt, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: bt,
          signal: (0, qt.x)(Kt)
        }, (0, dt.g)(bt));
        return await async function(tt) {
          if (!tt.ok) return 413 === tt.status ? "refused" : "retryLater";
          const jt = await tt.json();
          return "rejected" in jt ? (console.warn(`Session replay manifest refused: ${jt.reason}`), jt.retryable ? "retryLater" : "refused") : "uploaded"
        }(jt)
      } catch (Wt) {
        return console.warn("Session replay manifest upload failed.", Wt), "retryLater"
      }
    }
  },
  41297: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      g: () => Qt
    });
    var dt = bt(41274);
    const qt = 16384,
      Kt = 100,
      Wt = (0, dt.g)(',"domSegments":[]');

    function Dt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qt;
      const {
        domSegments: Dt,
        ...Qt
      } = tt.manifest, Ct = () => ({
        ...tt,
        manifest: {
          ...Qt,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Jt = (0, dt.g)(JSON.stringify(Ct())), Vt = [];
      let pt = {
          request: Ct(),
          items: []
        },
        It = Jt;
      const Tt = (tt, jt) => {
          var bt;
          return "domSegments" === jt ? null !== (bt = tt.manifest.domSegments) && void 0 !== bt ? bt : [] : "creatorGrants" === jt ? tt.creatorGrants : tt.manifest[jt]
        },
        nt = (tt, jt, bt) => bt + (tt.length > 0 ? 1 : "domSegments" === jt.list ? Wt : 0);
      for (const qt of jt) {
        const tt = (0, dt.g)(JSON.stringify(qt.value));
        let jt = Tt(pt.request, qt.list);
        pt.items.length > 0 && (It + nt(jt, qt, tt) > bt || jt.length >= Kt) && (Vt.push(pt), pt = {
          request: Ct(),
          items: []
        }, It = Jt, jt = Tt(pt.request, qt.list)), It += nt(jt, qt, tt), "domSegments" === qt.list && (pt.request.manifest.domSegments = jt), jt.push(qt.value), pt.items.push(qt)
      }
      return Vt.push(pt), Vt
    }

    function Qt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qt;
      return Dt(tt, function(tt) {
        var jt;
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
        }))), ...(null !== (jt = tt.manifest.domSegments) && void 0 !== jt ? jt : []).map((tt => ({
          list: "domSegments",
          value: tt
        })))]
      }(tt), jt).map((tt => {
        let {
          request: jt
        } = tt;
        return jt
      }))
    }
  },
  41284: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt
    });
    class dt extends Error {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(tt), this.status = jt, this.storageCode = bt
      }
    }
  },
  41270: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      h: () => qt,
      k: () => Kt,
      m: () => dt,
      n: () => Wt
    });
    const dt = "/index/replay/segment-upload-url",
      qt = "/index/replay/manifest";
    const Kt = 65536;

    function Wt(tt) {
      return {
        count: Math.ceil(tt.segmentDurationMs / tt.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * tt.bitrate / 8 * (tt.partDurationMs / 1e3)) + 32768
      }
    }
    const Dt = 432e5
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);