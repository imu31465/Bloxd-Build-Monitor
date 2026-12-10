export const id = 294;
export const ids = [294];
export const modules = {
  40927: (ff, tf, If) => {
    If.d(tf, {
      c: () => df
    });
    var bf = If(6526);
    const ef = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function Lf(ff) {
      return new Promise(((tf, If) => {
        ff.onsuccess = () => {
          tf(ff.result)
        }, ff.onerror = () => {
          If(ff.error)
        }
      }))
    }

    function nf(ff) {
      return new Promise(((tf, If) => {
        ff.oncomplete = () => {
          tf()
        }, ff.onerror = () => {
          If(ff.error)
        }, ff.onabort = () => {
          var tf;
          If(null !== (tf = ff.error) && void 0 !== tf ? tf : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function Ef(ff) {
      return IDBKeyRange.bound([ff], [ff, []])
    }

    function af(ff, tf) {
      return IDBKeyRange.bound([ff, tf], [ff, tf, []])
    }
    class df {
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
      putRecording(ff) {
        this.write(["recordings"], (tf => {
          tf.objectStore("recordings").put(ff)
        }))
      }
      putVideoSequence(ff, tf, If) {
        this.write(["recordings", "videoSequences"], (bf => {
          bf.objectStore("recordings").put(ff), bf.objectStore("videoSequences").put({
            recordingId: ff.recordingId,
            segmentId: tf,
            sequence: If
          })
        }))
      }
      appendVideo(ff, tf) {
        this.write(["videoHeaders", "videoChunks"], (If => {
          If.objectStore("videoHeaders").put(ff);
          const bf = If.objectStore("videoChunks");
          for (const ff of tf) bf.put(ff)
        }))
      }
      putVideoProgress(ff, tf) {
        this.write(["videoProgress", "videoChunks"], (If => {
          if (If.objectStore("videoProgress").put(ff), tf > 0) {
            const {
              recordingId: bf,
              segmentId: ef
            } = ff;
            If.objectStore("videoChunks").delete(IDBKeyRange.bound([bf, ef, 0], [bf, ef, tf], !1, !0))
          }
        }))
      }
      removeVideoChunks(ff, tf) {
        this.write(["videoChunks"], (If => {
          If.objectStore("videoChunks").delete(af(ff, tf))
        }))
      }
      removeVideo(ff, tf) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (If => {
          If.objectStore("videoHeaders").delete([ff, tf]), If.objectStore("videoChunks").delete(af(ff, tf)), If.objectStore("videoSequences").delete([ff, tf]), If.objectStore("videoProgress").delete([ff, tf])
        }))
      }
      putTelemetry(ff) {
        this.write(["telemetry"], (tf => {
          tf.objectStore("telemetry").put(ff)
        }))
      }
      removeTelemetry(ff, tf) {
        this.write(["telemetry"], (If => {
          If.objectStore("telemetry").delete([ff, tf])
        }))
      }
      putDom(ff) {
        this.write(["dom"], (tf => {
          tf.objectStore("dom").put(ff)
        }))
      }
      queueDom(ff, tf, If) {
        this.write(["recordings", "dom", "domTail"], (bf => {
          bf.objectStore("recordings").put(ff), bf.objectStore("dom").put(tf), bf.objectStore("domTail").delete(af(tf.recordingId, If))
        }), (bf => {
          console.warn(`Session replay couldn't journal page recording chunk ${tf.sequence}; a closing tab may lose it.`, bf), this.write(["recordings", "domTail"], (bf => {
            bf.objectStore("recordings").put(ff), bf.objectStore("domTail").delete(af(tf.recordingId, If))
          }))
        }))
      }
      putDomTail(ff) {
        this.tailRecordings.add(ff.recordingId), this.write(["domTail"], (tf => {
          tf.objectStore("domTail").put(ff)
        }))
      }
      removeDomTail(ff, tf) {
        this.write(["domTail"], (If => {
          If.objectStore("domTail").delete(af(ff, tf))
        }))
      }
      removeDom(ff, tf) {
        this.write(["dom"], (If => {
          If.objectStore("dom").delete([ff, tf])
        }))
      }
      putTimeline(ff) {
        this.write(["timeline"], (tf => {
          tf.objectStore("timeline").put(ff)
        }))
      }
      removeTimeline(ff, tf) {
        0 !== tf.length && this.write(["timeline"], (If => {
          const bf = If.objectStore("timeline");
          for (const ef of tf) bf.delete([ff, ef])
        }))
      }
      async listRecordings() {
        const ff = await this.open();
        return await Lf(ff.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(ff) {
        const tf = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          If = Ef(ff.recordingId),
          bf = ff => Lf(tf.objectStore(ff).getAll(If)),
          [ef, nf, af, df, sf, Df, zf, uf] = await Promise.all([bf("videoHeaders"), bf("videoChunks"), bf("videoSequences"), bf("videoProgress"), bf("telemetry"), bf("dom"), bf("domTail"), bf("timeline")]);
        return {
          recording: ff,
          telemetry: sf,
          dom: Df,
          domTails: zf,
          timeline: uf,
          video: ef.map((ff => {
            var tf, If, bf;
            return {
              header: ff,
              sequence: null !== (tf = null === (If = af.find((tf => tf.segmentId === ff.segmentId))) || void 0 === If ? void 0 : If.sequence) && void 0 !== tf ? tf : null,
              progress: null !== (bf = df.find((tf => tf.segmentId === ff.segmentId))) && void 0 !== bf ? bf : null,
              chunks: nf.filter((tf => tf.segmentId === ff.segmentId))
            }
          }))
        }
      }
      async deleteRecording(ff) {
        const tf = (await this.open()).transaction([...ef], "readwrite");
        tf.objectStore("recordings").delete(ff);
        for (const If of ef.slice(1)) tf.objectStore(If).delete(Ef(ff));
        await nf(tf)
      }
      async forgetSent(ff, tf) {
        const If = (await this.open()).transaction([...ef], "readwrite"),
          {
            recordingId: bf
          } = ff;
        If.objectStore("recordings").put(ff);
        for (const ef of tf.videoSegmentIds) If.objectStore("videoHeaders").delete([bf, ef]), If.objectStore("videoChunks").delete(af(bf, ef)), If.objectStore("videoSequences").delete([bf, ef]), If.objectStore("videoProgress").delete([bf, ef]);
        for (const ef of tf.telemetrySequences) If.objectStore("telemetry").delete([bf, ef]);
        for (const ef of tf.domSequences) If.objectStore("dom").delete([bf, ef]);
        for (const ef of tf.domTailChunks) If.objectStore("domTail").delete(af(bf, ef));
        for (const ef of tf.timelineUuids) If.objectStore("timeline").delete([bf, ef]);
        await nf(If)
      }
      write(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ff => {
          this.fail(ff)
        };
        if (this.failed) return;
        const bf = bf => {
          try {
            var ef;
            const Lf = bf.transaction(ff, "readwrite");
            tf(Lf), null === (ef = Lf.commit) || void 0 === ef || ef.call(Lf), nf(Lf).catch(If)
          } catch (Lf) {
            If(Lf)
          }
        };
        null === this.db ? this.open().then(bf, (ff => {
          this.fail(ff)
        })) : bf(this.db)
      }
      fail(ff) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", ff), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const ff = ff => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", ff)
        };
        try {
          const tf = this.db.transaction(["domTail"], "readwrite");
          for (const ff of this.tailRecordings) tf.objectStore("domTail").delete(Ef(ff));
          nf(tf).catch(ff)
        } catch (tf) {
          ff(tf)
        }
      }
      open() {
        return this.opening ??= new Promise(((ff, tf) => {
          const If = indexedDB.open(bf.m, 5);
          If.onupgradeneeded = ff => {
            const tf = If.result;
            ff.oldVersion < 1 && (tf.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), tf.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), tf.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), tf.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), tf.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), ff.oldVersion < 2 && tf.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), ff.oldVersion < 3 && tf.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), ff.oldVersion < 4 && tf.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), tf.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let ef = !1;
          If.onblocked = () => {
            ef = !0, tf(new Error("An older tab holds the upload journal at an earlier version"))
          }, If.onsuccess = () => {
            ef ? If.result.close() : (this.db = If.result, this.db.onversionchange = () => {
              var ff;
              this.dropTails(), null === (ff = this.db) || void 0 === ff || ff.close(), this.db = null, this.opening = null
            }, ff(If.result))
          }, If.onerror = () => {
            tf(If.error)
          }
        })), this.opening
      }
    }
  },
  40892: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      f: () => Lf,
      h: () => Ef
    });
    var bf = If(40868);
    const ef = new TextEncoder;

    function Lf(ff, tf) {
      return new Blob([ef.encode(`${JSON.stringify(ff)}\n`), tf], {
        type: "text/plain"
      })
    }
    class nf {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = ff, this.relay = tf, this.nowMs = If, this.refused = !1, this.skipUntilMs = 0
      }
      async send(ff, tf, If, ef, nf) {
        if (this.goesDirect(tf, If)) return null;
        const Ef = Lf({
            token: this.token,
            contentType: If,
            target: ff
          }, tf),
          af = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Ef,
            signal: ef
          };
        let df;
        try {
          const ff = tf.byteLength <= bf.e ? await bf.i.fetch(this.relay.url, af, Ef.size, If) : await fetch(this.relay.url, af);
          if (!ff.ok) throw new Error(`HTTP ${ff.status}`);
          if (df = await ff.json(), "refused" !== df.outcome && ("forwarded" !== df.outcome || !Number.isInteger(df.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(df)}`)
        } catch (sf) {
          if (!0 === (null === nf || void 0 === nf ? void 0 : nf.aborted)) throw sf;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", sf), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === df.outcome ? (console.info(`Session replay's part joiner refused to relay (${df.reason}); uploading straight to storage.`), this.refused = !0, null) : df.status
      }
      beacon(ff, tf, If, bf) {
        if (this.goesDirect(tf, If)) return null;
        const ef = Lf({
          token: this.token,
          contentType: If,
          target: ff
        }, tf);
        return bf.sendUploadBeacon(this.relay.url, ef, ef.size)
      }
      goesDirect(ff, tf) {
        return this.refused || this.nowMs() < this.skipUntilMs || ff.byteLength > this.relay.maxBytes || "video/mp4" === tf
      }
    }

    function Ef(ff) {
      return void 0 === (null === ff || void 0 === ff ? void 0 : ff.relay) ? null : new nf(ff.token, ff.relay)
    }
    class af {
      constructor() {
        this.relays = new Map
      }
      for (ff) {
        let tf = this.relays.get(ff.recordingId);
        return void 0 === tf && (tf = Ef(ff.partJoiner), this.relays.set(ff.recordingId, tf)), tf
      }
    }
  },
  40902: (ff, tf, If) => {
    If.d(tf, {
      e: () => Xf,
      h: () => uf,
      k: () => af
    });
    var bf = If(40868),
      ef = If(1404),
      Lf = If(40894);
    const nf = 1024;

    function Ef(ff) {
      return 6e4 + Math.ceil(ff / 16384 * 1e3)
    }

    function af(ff, tf, If) {
      const ef = new FormData;
      let Lf = tf.byteLength + nf;
      for (const [nf, Ef] of Object.entries(ff.fields)) ef.append(nf, Ef), Lf += (0, bf.m)(nf) + (0, bf.m)(Ef);
      return ef.append("file", new Blob([tf], {
        type: If
      })), {
        form: ef,
        byteLength: Lf
      }
    }

    function df(ff, tf, If) {
      return new Lf.e(`Segment ${ff} failed with ${tf}${null===If?"":` (${If})`}`, tf, If)
    }

    function sf(ff) {
      if (ff < 200 || ff > 299) throw df("POST", ff, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Df(ff, tf) {
      if ((ff < 200 || ff > 299) && (!tf || 412 !== ff)) throw df("PUT", ff, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function zf(ff) {
      var tf, If;
      if (ff.ok) return null;
      let bf;
      try {
        bf = await ff.text()
      } catch (ef) {
        return console.warn("Session replay couldn't read storage's error answer", ef), null
      }
      return null !== (tf = null === (If = /<Code>([^<]+)<\/Code>/.exec(bf)) || void 0 === If ? void 0 : If[1]) && void 0 !== tf ? tf : null
    }
    class uf {
      constructor(ff) {
        var tf;
        let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = ff, this.deadline = void 0, this.relay = void 0, this.deadline = If.deadline, this.relay = null !== (tf = If.relay) && void 0 !== tf ? tf : null
      }
      requestPutUrl(ff) {
        return this.presign(ff)
      }
      requestPostTargets(ff) {
        return this.presign(ff)
      }
      async presign(ff) {
        const tf = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(ff),
          signal: this.signal(6e4)
        });
        if (!tf.ok) throw new Lf.e(`Segment presign failed with ${tf.status}`, tf.status);
        return await tf.json()
      }
      async put(ff, tf, If, ef) {
        const Lf = await this.sendThroughRelay({
          method: "PUT",
          url: ff,
          ifNoneMatch: ef
        }, tf, If);
        if (null !== Lf) return void Df(Lf, ef);
        const nf = {
            method: "PUT",
            headers: {
              "Content-Type": If,
              ...ef ? {
                "If-None-Match": "*"
              } : {}
            },
            body: tf,
            signal: this.signal(Ef(tf.byteLength))
          },
          af = tf.byteLength <= bf.e ? await bf.i.fetch(ff, nf, tf.byteLength, If) : await fetch(ff, nf);
        Df(af.status, ef, await zf(af))
      }
      async post(ff, tf, If) {
        const ef = await this.sendThroughRelay({
          method: "POST",
          url: ff.url,
          fields: ff.fields
        }, tf, If);
        if (null !== ef) return void sf(ef);
        const {
          form: Lf,
          byteLength: nf
        } = af(ff, tf, If), df = {
          method: "POST",
          body: Lf,
          signal: this.signal(Ef(nf))
        }, Df = nf <= bf.e ? await bf.i.fetch(ff.url, df, nf, If) : await fetch(ff.url, df);
        sf(Df.status, await zf(Df))
      }
      async sendThroughRelay(ff, tf, If) {
        return null === this.relay ? null : await this.relay.send(ff, tf, If, this.signal(Ef(tf.byteLength)), this.deadline)
      }
      signal(ff) {
        const tf = (0, ef.t)(ff);
        return void 0 === this.deadline ? tf : (0, ef.m)([this.deadline, tf])
      }
    }
    class Xf {
      async requestPutUrl(ff) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(ff) {
        return {
          targets: Array.from({
            length: ff.parts.count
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
  40844: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf
    });
    var bf = If(39537),
      ef = If.n(bf);

    function Lf() {
      return ef()('(()=>{var ff={11:(ff,tf,If)=>{function bf(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function ef(ff){return ff instanceof Uint8Array&&(!bf()||!Buffer.isBuffer(ff))}function Lf(ff){return ff instanceof ArrayBuffer}function nf(ff){return!!bf()&&Buffer.isBuffer(ff)}var Ef=If(18).d,af=If(20).e,df="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";tf.d=function(ff){if(!ef(ff)&&!Lf(ff)&&!nf(ff))throw new TypeError(df);var tf=!1,If=!1;ef(ff)?tf=!0:Lf(ff)&&(If=!0,ff=new Uint8Array(ff));var bf,Ef,sf,Df=new af(ff),zf=Df.maxCompressedLength();if(tf?(bf=new Uint8Array(zf),sf=Df.compressToBuffer(bf)):If?(bf=new ArrayBuffer(zf),Ef=new Uint8Array(bf),sf=Df.compressToBuffer(Ef)):(bf=Buffer.alloc(zf),sf=Df.compressToBuffer(bf)),!bf.slice){var uf=new Uint8Array(Array.prototype.slice.call(bf,0,sf));if(tf)return uf;if(If)return uf.buffer;throw new Error("Not implemented")}return bf.slice(0,sf)}},20:(ff,tf)=>{var If=new Array(15);function bf(ff,tf){return 506832829*ff>>>tf}function ef(ff,tf){return ff[tf]+(ff[tf+1]<<8)+(ff[tf+2]<<16)+(ff[tf+3]<<24)}function Lf(ff,tf,If){return ff[tf]===ff[If]&&ff[tf+1]===ff[If+1]&&ff[tf+2]===ff[If+2]&&ff[tf+3]===ff[If+3]}function nf(ff,tf,If,bf,ef){return If<=60?(bf[ef]=If-1<<2,ef+=1):If<256?(bf[ef]=240,bf[ef+1]=If-1,ef+=2):(bf[ef]=244,bf[ef+1]=If-1&255,bf[ef+2]=If-1>>>8,ef+=3),function(ff,tf,If,bf,ef){var Lf;for(Lf=0;Lf<ef;Lf++)If[bf+Lf]=ff[tf+Lf]}(ff,tf,bf,ef,If),ef+If}function Ef(ff,tf,If,bf){return bf<12&&If<2048?(ff[tf]=1+(bf-4<<2)+(If>>>8<<5),ff[tf+1]=255&If,tf+2):(ff[tf]=2+(bf-1<<2),ff[tf+1]=255&If,ff[tf+2]=If>>>8,tf+3)}function af(ff,tf,If,bf){for(;bf>=68;)tf=Ef(ff,tf,If,64),bf-=64;return bf>64&&(tf=Ef(ff,tf,If,60),bf-=60),Ef(ff,tf,If,bf)}function df(ff,tf,Ef,df,sf){for(var Df=1;1<<Df<=Ef&&Df<=14;)Df+=1;var zf=32-(Df-=1);"undefined"===typeof If[Df]&&(If[Df]=new Uint16Array(1<<Df));var uf,Xf=If[Df];for(uf=0;uf<Xf.length;uf++)Xf[uf]=0;var of,Cf,wf,Uf,Jf,rf,Tf,Of,kf,Kf,lf=tf+Ef,Bf=tf,Qf=tf,Yf=!0;if(Ef>=15)for(of=lf-15,wf=bf(ef(ff,tf+=1),zf);Yf;){rf=32,Uf=tf;do{if(Cf=wf,Tf=rf>>>5,rf+=1,Uf=(tf=Uf)+Tf,tf>of){Yf=!1;break}wf=bf(ef(ff,Uf),zf),Jf=Bf+Xf[Cf],Xf[Cf]=tf-Bf}while(!Lf(ff,tf,Jf));if(!Yf)break;sf=nf(ff,Qf,tf-Qf,df,sf);do{for(Of=tf,kf=4;tf+kf<lf&&ff[tf+kf]===ff[Jf+kf];)kf+=1;if(tf+=kf,sf=af(df,sf,Of-Jf,kf),Qf=tf,tf>=of){Yf=!1;break}Xf[bf(ef(ff,tf-1),zf)]=tf-1-Bf,Jf=Bf+Xf[Kf=bf(ef(ff,tf),zf)],Xf[Kf]=tf-Bf}while(Lf(ff,tf,Jf));if(!Yf)break;wf=bf(ef(ff,tf+=1),zf)}return Qf<lf&&(sf=nf(ff,Qf,lf-Qf,df,sf)),sf}function sf(ff){this.array=ff}sf.prototype.maxCompressedLength=function(){var ff=this.array.length;return 32+ff+Math.floor(ff/6)},sf.prototype.compressToBuffer=function(ff){var tf,If=this.array,bf=If.length,ef=0,Lf=0;for(Lf=function(ff,tf,If){do{tf[If]=127&ff,(ff>>>=7)>0&&(tf[If]+=128),If+=1}while(ff>0);return If}(bf,ff,Lf);ef<bf;)Lf=df(If,ef,tf=Math.min(bf-ef,65536),ff,Lf),ef+=tf;return Lf},tf.e=sf},18:(ff,tf)=>{var If=[0,255,65535,16777215,4294967295];function bf(ff,tf,If,bf,ef){var Lf;for(Lf=0;Lf<ef;Lf++)If[bf+Lf]=ff[tf+Lf]}function ef(ff,tf,If,bf){var ef;for(ef=0;ef<bf;ef++)ff[tf+ef]=ff[tf-If+ef]}function Lf(ff){this.array=ff,this.pos=0}Lf.prototype.readUncompressedLength=function(){for(var ff,tf,If=0,bf=0;bf<32&&this.pos<this.array.length;){if(ff=this.array[this.pos],this.pos+=1,(tf=127&ff)<<bf>>>bf!==tf)return-1;if(If|=tf<<bf,ff<128)return If;bf+=7}return-1},Lf.prototype.uncompressToBuffer=function(ff){for(var tf,Lf,nf,Ef,af=this.array,df=af.length,sf=this.pos,Df=0;sf<af.length;)if(tf=af[sf],sf+=1,0===(3&tf)){if((Lf=1+(tf>>>2))>60){if(sf+3>=df)return!1;nf=Lf-60,Lf=1+((Lf=af[sf]+(af[sf+1]<<8)+(af[sf+2]<<16)+(af[sf+3]<<24))&If[nf]),sf+=nf}if(sf+Lf>df)return!1;bf(af,sf,ff,Df,Lf),sf+=Lf,Df+=Lf}else{switch(3&tf){case 1:Lf=4+(tf>>>2&7),Ef=af[sf]+(tf>>>5<<8),sf+=1;break;case 2:if(sf+1>=df)return!1;Lf=1+(tf>>>2),Ef=af[sf]+(af[sf+1]<<8),sf+=2;break;case 3:if(sf+3>=df)return!1;Lf=1+(tf>>>2),Ef=af[sf]+(af[sf+1]<<8)+(af[sf+2]<<16)+(af[sf+3]<<24),sf+=4}if(0===Ef||Ef>Df)return!1;ef(ff,Df,Ef,Lf),Df+=Lf}return!0},tf.d=Lf}},tf={};var If=function If(bf){var ef=tf[bf];if(void 0!==ef)return ef.exports;var Lf=tf[bf]={exports:{}};return ff[bf](Lf,Lf.exports,If),Lf.exports}(11);function bf(ff){const tf=(new TextEncoder).encode(ff);return{bytes:(0,If.d)(tf),inflatedBytes:tf.byteLength}}const ef=self;self.onmessage=ff=>{const{id:tf,text:If}=ff.data,Lf={id:tf,...bf(If)};ef.postMessage(Lf,[Lf.bytes.buffer])}})();', "Worker", void 0, If.p + "replayDomChunk.worker.d559b9e9.worker.js")
    }
    class nf {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = ff, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(ff) {
        return new Promise(((tf, If) => {
          var bf;
          const ef = null !== (bf = this.worker) && void 0 !== bf ? bf : this.start();
          if (null === ef) return void If(this.failure);
          const Lf = this.nextId++;
          this.waiting.set(Lf, {
            resolve: tf,
            reject: If
          });
          const nf = {
            id: Lf,
            text: ff
          };
          ef.postMessage(nf), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Lf
        } catch (ff) {
          return this.broke(`didn't start: ${String(ff)}`), null
        }
        return this.worker.onmessage = ff => {
          const {
            id: tf,
            bytes: If,
            inflatedBytes: bf
          } = ff.data, ef = this.waiting.get(tf);
          this.waiting.delete(tf), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === ef || void 0 === ef || ef.resolve({
            bytes: If,
            inflatedBytes: bf
          })
        }, this.worker.onerror = ff => {
          this.broke(ff.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const ff = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - ff > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(ff) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${ff}`), this.fail(new Error(`page recording worker failed: ${ff}`))
      }
      fail(ff) {
        var tf;
        this.failure ??= ff, this.stopWatchdog(), null === (tf = this.worker) || void 0 === tf || tf.terminate(), this.worker = null;
        for (const {
            reject: If
          }
          of this.waiting.values()) If(ff);
        this.waiting.clear()
      }
    }
  },
  40818: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef
    });
    var bf = If(40825);

    function ef(ff) {
      const tf = (new TextEncoder).encode(ff);
      return {
        bytes: (0, bf.b)(tf),
        inflatedBytes: tf.byteLength
      }
    }
  },
  40850: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf
    });
    const bf = 20;
    let ef = Date.now() - performance.now();

    function Lf() {
      const ff = performance.now(),
        tf = Date.now();
      return Math.abs(tf - (ff + ef)) > bf && (ef = tf - ff), ff + ef
    }
  },
  40852: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf
    });
    var bf = If(40855),
      ef = If(40864),
      Lf = If(1387);

    function nf() {
      return {
        segmentUploadUrl: `${Lf.clientSideServerUrls.indexUrl}${bf.m}`,
        manifestUrl: `${Lf.clientSideServerUrls.indexUrl}${bf.i}`,
        timeline: {
          url: `${Lf.clientSideServerUrls.indexUrl}${ef.o}`,
          maxEvents: ef.f,
          maxBodyBytes: ef.e
        }
      }
    }
  },
  40868: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef,
      i: () => nf,
      m: () => Lf
    });
    var bf = If(2029);
    const ef = 32768;

    function Lf(ff) {
      return (new TextEncoder).encode(ff).byteLength
    }
    const nf = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ff, tf, If, ef, Lf) {
        if (this.inFlightBytes + If > 49152) return await fetch(ff, tf);
        this.inFlightBytes += If, this.countLabel(ef, 1), null === Lf || void 0 === Lf || Lf(!0);
        const nf = () => {
          this.inFlightBytes -= If, this.countLabel(ef, -1)
        };
        let Ef;
        try {
          Ef = await fetch(ff, {
            ...tf,
            keepalive: !0
          })
        } catch (df) {
          var af;
          if (nf(), null !== (af = tf.signal) && void 0 !== af && af.aborted || (0, bf.c)()) throw df;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", df), null === Lf || void 0 === Lf || Lf(!1), await fetch(ff, tf)
        }
        return nf(), Ef
      }
      isInFlight(ff) {
        var tf;
        return (null !== (tf = this.inFlightLabels.get(ff)) && void 0 !== tf ? tf : 0) > 0
      }
      sendBeacon(ff, tf) {
        const If = Lf(tf);
        return !(this.inFlightBytes + If > 57344) && this.beaconSent(navigator.sendBeacon(ff, new Blob([tf], {
          type: "text/plain"
        })), If)
      }
      sendUploadBeacon(ff, tf, If) {
        return !(this.inFlightBytes + If > 40960) && this.beaconSent(navigator.sendBeacon(ff, tf), If)
      }
      countLabel(ff, tf) {
        var If;
        void 0 !== ff && this.inFlightLabels.set(ff, (null !== (If = this.inFlightLabels.get(ff)) && void 0 !== If ? If : 0) + tf)
      }
      beaconSent(ff, tf) {
        return ff && (this.inFlightBytes += tf, setTimeout((() => {
          this.inFlightBytes -= tf
        }), 1e4)), ff
      }
    }
  },
  40877: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf
    });
    var bf = If(40868),
      ef = If(1404);
    const Lf = 6e4;
    async function nf(ff, tf) {
      const If = JSON.stringify(tf);
      try {
        const tf = await bf.i.fetch(ff, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: If,
          signal: (0, ef.t)(Lf)
        }, (0, bf.m)(If));
        return await async function(ff) {
          if (!ff.ok) return 413 === ff.status ? "refused" : "retryLater";
          const tf = await ff.json();
          return "rejected" in tf ? (console.warn(`Session replay manifest refused: ${tf.reason}`), tf.retryable ? "retryLater" : "refused") : "uploaded"
        }(tf)
      } catch (nf) {
        return console.warn("Session replay manifest upload failed.", nf), "retryLater"
      }
    }
  },
  40886: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef,
      g: () => af
    });
    var bf = If(40868);
    const ef = 16384,
      Lf = 100,
      nf = (0, bf.m)(',"domSegments":[]');

    function Ef(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ef;
      const {
        domSegments: Ef,
        ...af
      } = ff.manifest, df = () => ({
        ...ff,
        manifest: {
          ...af,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), sf = (0, bf.m)(JSON.stringify(df())), Df = [];
      let zf = {
          request: df(),
          items: []
        },
        uf = sf;
      const Xf = (ff, tf) => {
          var If;
          return "domSegments" === tf ? null !== (If = ff.manifest.domSegments) && void 0 !== If ? If : [] : "creatorGrants" === tf ? ff.creatorGrants : ff.manifest[tf]
        },
        of = (ff, tf, If) => If + (ff.length > 0 ? 1 : "domSegments" === tf.list ? nf : 0);
      for (const ef of tf) {
        const ff = (0, bf.m)(JSON.stringify(ef.value));
        let tf = Xf(zf.request, ef.list);
        zf.items.length > 0 && (uf + of(tf, ef, ff) > If || tf.length >= Lf) && (Df.push(zf), zf = {
          request: df(),
          items: []
        }, uf = sf, tf = Xf(zf.request, ef.list)), uf += of(tf, ef, ff), "domSegments" === ef.list && (zf.request.manifest.domSegments = tf), tf.push(ef.value), zf.items.push(ef)
      }
      return Df.push(zf), Df
    }

    function af(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ef;
      return Ef(ff, function(ff) {
        var tf;
        return [...ff.creatorGrants.map((ff => ({
          list: "creatorGrants",
          value: ff
        }))), ...ff.manifest.games.map((ff => ({
          list: "games",
          value: ff
        }))), ...ff.manifest.videoSegments.map((ff => ({
          list: "videoSegments",
          value: ff
        }))), ...ff.manifest.telemetrySegments.map((ff => ({
          list: "telemetrySegments",
          value: ff
        }))), ...(null !== (tf = ff.manifest.domSegments) && void 0 !== tf ? tf : []).map((ff => ({
          list: "domSegments",
          value: ff
        })))]
      }(ff), tf).map((ff => {
        let {
          request: tf
        } = ff;
        return tf
      }))
    }
  },
  40894: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    class bf extends Error {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ff), this.status = tf, this.storageCode = If
      }
    }
  },
  40864: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef,
      f: () => Lf,
      j: () => nf,
      n: () => Ef,
      o: () => bf
    });
    const bf = "/index/replay/timeline",
      ef = 102400,
      Lf = 100,
      nf = 64,
      Ef = 32768
  },
  40855: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef,
      h: () => af,
      i: () => ef,
      j: () => Lf,
      m: () => bf,
      p: () => nf
    });
    const bf = "/index/replay/segment-upload-url",
      ef = "/index/replay/manifest";
    const Lf = 65536;

    function nf(ff) {
      return {
        count: Math.ceil(ff.segmentDurationMs / ff.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * ff.bitrate / 8 * (ff.partDurationMs / 1e3)) + 32768
      }
    }
    const Ef = 24576,
      af = (Math.ceil(Ef / 3), 432e5)
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);