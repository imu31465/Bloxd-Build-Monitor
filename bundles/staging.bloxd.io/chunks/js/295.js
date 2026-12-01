export const id = 295;
export const ids = [295];
export const modules = {
  42531: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ge
    });
    var Be = Pe(5732);
    const fe = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];

    function Ee(ee) {
      return new Promise(((Me, Pe) => {
        ee.onsuccess = () => {
          Me(ee.result)
        }, ee.onerror = () => {
          Pe(ee.error)
        }
      }))
    }

    function Ne(ee) {
      return new Promise(((Me, Pe) => {
        ee.oncomplete = () => {
          Me()
        }, ee.onerror = () => {
          Pe(ee.error)
        }, ee.onabort = () => {
          var Me;
          Pe(null !== (Me = ee.error) && void 0 !== Me ? Me : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function Qe(ee) {
      return IDBKeyRange.bound([ee], [ee, []])
    }

    function Fe(ee, Me) {
      return IDBKeyRange.bound([ee, Me], [ee, Me, []])
    }
    class ge {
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
      putRecording(ee) {
        this.write(["recordings"], (Me => {
          Me.objectStore("recordings").put(ee)
        }))
      }
      putVideoSequence(ee, Me, Pe) {
        this.write(["recordings", "videoSequences"], (Be => {
          Be.objectStore("recordings").put(ee), Be.objectStore("videoSequences").put({
            recordingId: ee.recordingId,
            segmentId: Me,
            sequence: Pe
          })
        }))
      }
      appendVideo(ee, Me) {
        this.write(["videoHeaders", "videoChunks"], (Pe => {
          Pe.objectStore("videoHeaders").put(ee);
          const Be = Pe.objectStore("videoChunks");
          for (const ee of Me) Be.put(ee)
        }))
      }
      putVideoProgress(ee, Me) {
        this.write(["videoProgress", "videoChunks"], (Pe => {
          if (Pe.objectStore("videoProgress").put(ee), Me > 0) {
            const {
              recordingId: Be,
              segmentId: fe
            } = ee;
            Pe.objectStore("videoChunks").delete(IDBKeyRange.bound([Be, fe, 0], [Be, fe, Me], !1, !0))
          }
        }))
      }
      removeVideoChunks(ee, Me) {
        this.write(["videoChunks"], (Pe => {
          Pe.objectStore("videoChunks").delete(Fe(ee, Me))
        }))
      }
      removeVideo(ee, Me) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Pe => {
          Pe.objectStore("videoHeaders").delete([ee, Me]), Pe.objectStore("videoChunks").delete(Fe(ee, Me)), Pe.objectStore("videoSequences").delete([ee, Me]), Pe.objectStore("videoProgress").delete([ee, Me])
        }))
      }
      putTelemetry(ee) {
        this.write(["telemetry"], (Me => {
          Me.objectStore("telemetry").put(ee)
        }))
      }
      removeTelemetry(ee, Me) {
        this.write(["telemetry"], (Pe => {
          Pe.objectStore("telemetry").delete([ee, Me])
        }))
      }
      putDom(ee) {
        this.write(["dom"], (Me => {
          Me.objectStore("dom").put(ee)
        }))
      }
      queueDom(ee, Me, Pe) {
        this.write(["recordings", "dom", "domTail"], (Be => {
          Be.objectStore("recordings").put(ee), Be.objectStore("dom").put(Me), Be.objectStore("domTail").delete(Fe(Me.recordingId, Pe))
        }), (Be => {
          console.warn(`Session replay couldn't journal page recording chunk ${Me.sequence}; a closing tab may lose it.`, Be), this.write(["recordings", "domTail"], (Be => {
            Be.objectStore("recordings").put(ee), Be.objectStore("domTail").delete(Fe(Me.recordingId, Pe))
          }))
        }))
      }
      putDomTail(ee) {
        this.tailRecordings.add(ee.recordingId), this.write(["domTail"], (Me => {
          Me.objectStore("domTail").put(ee)
        }))
      }
      removeDomTail(ee, Me) {
        this.write(["domTail"], (Pe => {
          Pe.objectStore("domTail").delete(Fe(ee, Me))
        }))
      }
      removeDom(ee, Me) {
        this.write(["dom"], (Pe => {
          Pe.objectStore("dom").delete([ee, Me])
        }))
      }
      async listRecordings() {
        const ee = await this.open();
        return await Ee(ee.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(ee) {
        const Me = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
          Pe = Qe(ee.recordingId),
          Be = ee => Ee(Me.objectStore(ee).getAll(Pe)),
          [fe, Ne, Fe, ge, Ue, Ke, ke] = await Promise.all([Be("videoHeaders"), Be("videoChunks"), Be("videoSequences"), Be("videoProgress"), Be("telemetry"), Be("dom"), Be("domTail")]);
        return {
          recording: ee,
          telemetry: Ue,
          dom: Ke,
          domTails: ke,
          video: fe.map((ee => {
            var Me, Pe, Be;
            return {
              header: ee,
              sequence: null !== (Me = null === (Pe = Fe.find((Me => Me.segmentId === ee.segmentId))) || void 0 === Pe ? void 0 : Pe.sequence) && void 0 !== Me ? Me : null,
              progress: null !== (Be = ge.find((Me => Me.segmentId === ee.segmentId))) && void 0 !== Be ? Be : null,
              chunks: Ne.filter((Me => Me.segmentId === ee.segmentId))
            }
          }))
        }
      }
      async deleteRecording(ee) {
        const Me = (await this.open()).transaction([...fe], "readwrite");
        Me.objectStore("recordings").delete(ee);
        for (const Pe of fe.slice(1)) Me.objectStore(Pe).delete(Qe(ee));
        await Ne(Me)
      }
      async forgetSent(ee, Me) {
        const Pe = (await this.open()).transaction([...fe], "readwrite"),
          {
            recordingId: Be
          } = ee;
        Pe.objectStore("recordings").put(ee);
        for (const fe of Me.videoSegmentIds) Pe.objectStore("videoHeaders").delete([Be, fe]), Pe.objectStore("videoChunks").delete(Fe(Be, fe)), Pe.objectStore("videoSequences").delete([Be, fe]), Pe.objectStore("videoProgress").delete([Be, fe]);
        for (const fe of Me.telemetrySequences) Pe.objectStore("telemetry").delete([Be, fe]);
        for (const fe of Me.domSequences) Pe.objectStore("dom").delete([Be, fe]);
        for (const fe of Me.domTailChunks) Pe.objectStore("domTail").delete(Fe(Be, fe));
        await Ne(Pe)
      }
      write(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee => {
          this.fail(ee)
        };
        if (this.failed) return;
        const Be = Be => {
          try {
            var fe;
            const Ee = Be.transaction(ee, "readwrite");
            Me(Ee), null === (fe = Ee.commit) || void 0 === fe || fe.call(Ee), Ne(Ee).catch(Pe)
          } catch (Ee) {
            Pe(Ee)
          }
        };
        null === this.db ? this.open().then(Be, (ee => {
          this.fail(ee)
        })) : Be(this.db)
      }
      fail(ee) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", ee), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const ee = ee => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", ee)
        };
        try {
          const Me = this.db.transaction(["domTail"], "readwrite");
          for (const ee of this.tailRecordings) Me.objectStore("domTail").delete(Qe(ee));
          Ne(Me).catch(ee)
        } catch (Me) {
          ee(Me)
        }
      }
      open() {
        return this.opening ??= new Promise(((ee, Me) => {
          const Pe = indexedDB.open(Be.k, 4);
          Pe.onupgradeneeded = ee => {
            const Me = Pe.result;
            ee.oldVersion < 1 && (Me.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), Me.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), Me.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), Me.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), Me.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), ee.oldVersion < 2 && Me.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), ee.oldVersion < 3 && Me.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), Me.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            })
          };
          let fe = !1;
          Pe.onblocked = () => {
            fe = !0, Me(new Error("An older tab holds the upload journal at an earlier version"))
          }, Pe.onsuccess = () => {
            fe ? Pe.result.close() : (this.db = Pe.result, this.db.onversionchange = () => {
              var ee;
              this.dropTails(), null === (ee = this.db) || void 0 === ee || ee.close(), this.db = null, this.opening = null
            }, ee(Pe.result))
          }, Pe.onerror = () => {
            Me(Pe.error)
          }
        })), this.opening
      }
    }
  },
  42498: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Fe,
      e: () => Ee,
      i: () => Qe
    });
    var Be = Pe(42482);
    const fe = new TextEncoder;

    function Ee(ee, Me) {
      return new Blob([fe.encode(`${JSON.stringify(ee)}\n`), Me], {
        type: "text/plain"
      })
    }
    class Ne {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = ee, this.relay = Me, this.nowMs = Pe, this.refused = !1, this.skipUntilMs = 0
      }
      async send(ee, Me, Pe, fe, Ne) {
        if (this.goesDirect(Me, Pe)) return null;
        const Qe = Ee({
            token: this.token,
            contentType: Pe,
            target: ee
          }, Me),
          Fe = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Qe,
            signal: fe
          };
        let ge;
        try {
          const ee = Me.byteLength <= Be.e ? await Be.f.fetch(this.relay.url, Fe, Qe.size, Pe) : await fetch(this.relay.url, Fe);
          if (!ee.ok) throw new Error(`HTTP ${ee.status}`);
          if (ge = await ee.json(), "refused" !== ge.outcome && ("forwarded" !== ge.outcome || !Number.isInteger(ge.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(ge)}`)
        } catch (Ue) {
          if (!0 === (null === Ne || void 0 === Ne ? void 0 : Ne.aborted)) throw Ue;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Ue), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === ge.outcome ? (console.info(`Session replay's part joiner refused to relay (${ge.reason}); uploading straight to storage.`), this.refused = !0, null) : ge.status
      }
      beacon(ee, Me, Pe, Be) {
        if (this.goesDirect(Me, Pe)) return null;
        const fe = Ee({
          token: this.token,
          contentType: Pe,
          target: ee
        }, Me);
        return Be.sendUploadBeacon(this.relay.url, fe, fe.size)
      }
      goesDirect(ee, Me) {
        return this.refused || this.nowMs() < this.skipUntilMs || ee.byteLength > this.relay.maxBytes || "video/mp4" === Me
      }
    }

    function Qe(ee) {
      return void 0 === (null === ee || void 0 === ee ? void 0 : ee.relay) ? null : new Ne(ee.token, ee.relay)
    }
    class Fe {
      constructor() {
        this.relays = new Map
      }
      for (ee) {
        let Me = this.relays.get(ee.recordingId);
        return void 0 === Me && (Me = Qe(ee.partJoiner), this.relays.set(ee.recordingId, Me)), Me
      }
    }
  },
  42506: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => de,
      g: () => ie,
      k: () => Fe
    });
    var Be = Pe(42482),
      fe = Pe(1378),
      Ee = Pe(42502);
    const Ne = 1024;

    function Qe(ee) {
      return 6e4 + Math.ceil(ee / 16384 * 1e3)
    }

    function Fe(ee, Me, Pe) {
      const fe = new FormData;
      let Ee = Me.byteLength + Ne;
      for (const [Ne, Qe] of Object.entries(ee.fields)) fe.append(Ne, Qe), Ee += (0, Be.g)(Ne) + (0, Be.g)(Qe);
      return fe.append("file", new Blob([Me], {
        type: Pe
      })), {
        form: fe,
        byteLength: Ee
      }
    }

    function ge(ee, Me, Pe) {
      return new Ee.e(`Segment ${ee} failed with ${Me}${null===Pe?"":` (${Pe})`}`, Me, Pe)
    }

    function Ue(ee) {
      if (ee < 200 || ee > 299) throw ge("POST", ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Ke(ee, Me) {
      if ((ee < 200 || ee > 299) && (!Me || 412 !== ee)) throw ge("PUT", ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function ke(ee) {
      var Me, Pe;
      if (ee.ok) return null;
      let Be;
      try {
        Be = await ee.text()
      } catch (fe) {
        return console.warn("Session replay couldn't read storage's error answer", fe), null
      }
      return null !== (Me = null === (Pe = /<Code>([^<]+)<\/Code>/.exec(Be)) || void 0 === Pe ? void 0 : Pe[1]) && void 0 !== Me ? Me : null
    }
    class ie {
      constructor(ee) {
        var Me;
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = ee, this.deadline = void 0, this.relay = void 0, this.deadline = Pe.deadline, this.relay = null !== (Me = Pe.relay) && void 0 !== Me ? Me : null
      }
      requestPutUrl(ee) {
        return this.presign(ee)
      }
      requestPostTargets(ee) {
        return this.presign(ee)
      }
      async presign(ee) {
        const Me = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(ee),
          signal: this.signal(6e4)
        });
        if (!Me.ok) throw new Ee.e(`Segment presign failed with ${Me.status}`, Me.status);
        return await Me.json()
      }
      async put(ee, Me, Pe, fe) {
        const Ee = await this.sendThroughRelay({
          method: "PUT",
          url: ee,
          ifNoneMatch: fe
        }, Me, Pe);
        if (null !== Ee) return void Ke(Ee, fe);
        const Ne = {
            method: "PUT",
            headers: {
              "Content-Type": Pe,
              ...fe ? {
                "If-None-Match": "*"
              } : {}
            },
            body: Me,
            signal: this.signal(Qe(Me.byteLength))
          },
          Fe = Me.byteLength <= Be.e ? await Be.f.fetch(ee, Ne, Me.byteLength, Pe) : await fetch(ee, Ne);
        Ke(Fe.status, fe, await ke(Fe))
      }
      async post(ee, Me, Pe) {
        const fe = await this.sendThroughRelay({
          method: "POST",
          url: ee.url,
          fields: ee.fields
        }, Me, Pe);
        if (null !== fe) return void Ue(fe);
        const {
          form: Ee,
          byteLength: Ne
        } = Fe(ee, Me, Pe), ge = {
          method: "POST",
          body: Ee,
          signal: this.signal(Qe(Ne))
        }, Ke = Ne <= Be.e ? await Be.f.fetch(ee.url, ge, Ne, Pe) : await fetch(ee.url, ge);
        Ue(Ke.status, await ke(Ke))
      }
      async sendThroughRelay(ee, Me, Pe) {
        return null === this.relay ? null : await this.relay.send(ee, Me, Pe, this.signal(Qe(Me.byteLength)), this.deadline)
      }
      signal(ee) {
        const Me = (0, fe.w)(ee);
        return void 0 === this.deadline ? Me : (0, fe.n)([this.deadline, Me])
      }
    }
    class de {
      async requestPutUrl(ee) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(ee) {
        return {
          targets: Array.from({
            length: ee.parts.count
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
  42461: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne
    });
    var Be = Pe(38338),
      fe = Pe.n(Be);

    function Ee() {
      return fe()('(()=>{var ee={14:(ee,Me,Pe)=>{function Be(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function fe(ee){return ee instanceof Uint8Array&&(!Be()||!Buffer.isBuffer(ee))}function Ee(ee){return ee instanceof ArrayBuffer}function Ne(ee){return!!Be()&&Buffer.isBuffer(ee)}var Qe=Pe(20).e,Fe=Pe(24).b,ge="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";Me.b=function(ee){if(!fe(ee)&&!Ee(ee)&&!Ne(ee))throw new TypeError(ge);var Me=!1,Pe=!1;fe(ee)?Me=!0:Ee(ee)&&(Pe=!0,ee=new Uint8Array(ee));var Be,Qe,Ue,Ke=new Fe(ee),ke=Ke.maxCompressedLength();if(Me?(Be=new Uint8Array(ke),Ue=Ke.compressToBuffer(Be)):Pe?(Be=new ArrayBuffer(ke),Qe=new Uint8Array(Be),Ue=Ke.compressToBuffer(Qe)):(Be=Buffer.alloc(ke),Ue=Ke.compressToBuffer(Be)),!Be.slice){var ie=new Uint8Array(Array.prototype.slice.call(Be,0,Ue));if(Me)return ie;if(Pe)return ie.buffer;throw new Error("Not implemented")}return Be.slice(0,Ue)}},24:(ee,Me)=>{var Pe=new Array(15);function Be(ee,Me){return 506832829*ee>>>Me}function fe(ee,Me){return ee[Me]+(ee[Me+1]<<8)+(ee[Me+2]<<16)+(ee[Me+3]<<24)}function Ee(ee,Me,Pe){return ee[Me]===ee[Pe]&&ee[Me+1]===ee[Pe+1]&&ee[Me+2]===ee[Pe+2]&&ee[Me+3]===ee[Pe+3]}function Ne(ee,Me,Pe,Be,fe){return Pe<=60?(Be[fe]=Pe-1<<2,fe+=1):Pe<256?(Be[fe]=240,Be[fe+1]=Pe-1,fe+=2):(Be[fe]=244,Be[fe+1]=Pe-1&255,Be[fe+2]=Pe-1>>>8,fe+=3),function(ee,Me,Pe,Be,fe){var Ee;for(Ee=0;Ee<fe;Ee++)Pe[Be+Ee]=ee[Me+Ee]}(ee,Me,Be,fe,Pe),fe+Pe}function Qe(ee,Me,Pe,Be){return Be<12&&Pe<2048?(ee[Me]=1+(Be-4<<2)+(Pe>>>8<<5),ee[Me+1]=255&Pe,Me+2):(ee[Me]=2+(Be-1<<2),ee[Me+1]=255&Pe,ee[Me+2]=Pe>>>8,Me+3)}function Fe(ee,Me,Pe,Be){for(;Be>=68;)Me=Qe(ee,Me,Pe,64),Be-=64;return Be>64&&(Me=Qe(ee,Me,Pe,60),Be-=60),Qe(ee,Me,Pe,Be)}function ge(ee,Me,Qe,ge,Ue){for(var Ke=1;1<<Ke<=Qe&&Ke<=14;)Ke+=1;var ke=32-(Ke-=1);"undefined"===typeof Pe[Ke]&&(Pe[Ke]=new Uint16Array(1<<Ke));var ie,de=Pe[Ke];for(ie=0;ie<de.length;ie++)de[ie]=0;var me,Oe,Re,ue,Ze,Se,re,Ie,De,be,ve=Me+Qe,ne=Me,Ae=Me,ae=!0;if(Qe>=15)for(me=ve-15,Re=Be(fe(ee,Me+=1),ke);ae;){Se=32,ue=Me;do{if(Oe=Re,re=Se>>>5,Se+=1,ue=(Me=ue)+re,Me>me){ae=!1;break}Re=Be(fe(ee,ue),ke),Ze=ne+de[Oe],de[Oe]=Me-ne}while(!Ee(ee,Me,Ze));if(!ae)break;Ue=Ne(ee,Ae,Me-Ae,ge,Ue);do{for(Ie=Me,De=4;Me+De<ve&&ee[Me+De]===ee[Ze+De];)De+=1;if(Me+=De,Ue=Fe(ge,Ue,Ie-Ze,De),Ae=Me,Me>=me){ae=!1;break}de[Be(fe(ee,Me-1),ke)]=Me-1-ne,Ze=ne+de[be=Be(fe(ee,Me),ke)],de[be]=Me-ne}while(Ee(ee,Me,Ze));if(!ae)break;Re=Be(fe(ee,Me+=1),ke)}return Ae<ve&&(Ue=Ne(ee,Ae,ve-Ae,ge,Ue)),Ue}function Ue(ee){this.array=ee}Ue.prototype.maxCompressedLength=function(){var ee=this.array.length;return 32+ee+Math.floor(ee/6)},Ue.prototype.compressToBuffer=function(ee){var Me,Pe=this.array,Be=Pe.length,fe=0,Ee=0;for(Ee=function(ee,Me,Pe){do{Me[Pe]=127&ee,(ee>>>=7)>0&&(Me[Pe]+=128),Pe+=1}while(ee>0);return Pe}(Be,ee,Ee);fe<Be;)Ee=ge(Pe,fe,Me=Math.min(Be-fe,65536),ee,Ee),fe+=Me;return Ee},Me.b=Ue},20:(ee,Me)=>{var Pe=[0,255,65535,16777215,4294967295];function Be(ee,Me,Pe,Be,fe){var Ee;for(Ee=0;Ee<fe;Ee++)Pe[Be+Ee]=ee[Me+Ee]}function fe(ee,Me,Pe,Be){var fe;for(fe=0;fe<Be;fe++)ee[Me+fe]=ee[Me-Pe+fe]}function Ee(ee){this.array=ee,this.pos=0}Ee.prototype.readUncompressedLength=function(){for(var ee,Me,Pe=0,Be=0;Be<32&&this.pos<this.array.length;){if(ee=this.array[this.pos],this.pos+=1,(Me=127&ee)<<Be>>>Be!==Me)return-1;if(Pe|=Me<<Be,ee<128)return Pe;Be+=7}return-1},Ee.prototype.uncompressToBuffer=function(ee){for(var Me,Ee,Ne,Qe,Fe=this.array,ge=Fe.length,Ue=this.pos,Ke=0;Ue<Fe.length;)if(Me=Fe[Ue],Ue+=1,0===(3&Me)){if((Ee=1+(Me>>>2))>60){if(Ue+3>=ge)return!1;Ne=Ee-60,Ee=1+((Ee=Fe[Ue]+(Fe[Ue+1]<<8)+(Fe[Ue+2]<<16)+(Fe[Ue+3]<<24))&Pe[Ne]),Ue+=Ne}if(Ue+Ee>ge)return!1;Be(Fe,Ue,ee,Ke,Ee),Ue+=Ee,Ke+=Ee}else{switch(3&Me){case 1:Ee=4+(Me>>>2&7),Qe=Fe[Ue]+(Me>>>5<<8),Ue+=1;break;case 2:if(Ue+1>=ge)return!1;Ee=1+(Me>>>2),Qe=Fe[Ue]+(Fe[Ue+1]<<8),Ue+=2;break;case 3:if(Ue+3>=ge)return!1;Ee=1+(Me>>>2),Qe=Fe[Ue]+(Fe[Ue+1]<<8)+(Fe[Ue+2]<<16)+(Fe[Ue+3]<<24),Ue+=4}if(0===Qe||Qe>Ke)return!1;fe(ee,Ke,Qe,Ee),Ke+=Ee}return!0},Me.e=Ee}},Me={};var Pe=function Pe(Be){var fe=Me[Be];if(void 0!==fe)return fe.exports;var Ee=Me[Be]={exports:{}};return ee[Be](Ee,Ee.exports,Pe),Ee.exports}(14);function Be(ee){const Me=(new TextEncoder).encode(ee);return{bytes:(0,Pe.b)(Me),inflatedBytes:Me.byteLength}}const fe=self;self.onmessage=ee=>{const{id:Me,text:Pe}=ee.data,Ee={id:Me,...Be(Pe)};fe.postMessage(Ee,[Ee.bytes.buffer])}})();', "Worker", void 0, Pe.p + "replayDomChunk.worker.84d83755.worker.js")
    }
    class Ne {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = ee, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(ee) {
        return new Promise(((Me, Pe) => {
          var Be;
          const fe = null !== (Be = this.worker) && void 0 !== Be ? Be : this.start();
          if (null === fe) return void Pe(this.failure);
          const Ee = this.nextId++;
          this.waiting.set(Ee, {
            resolve: Me,
            reject: Pe
          });
          const Ne = {
            id: Ee,
            text: ee
          };
          fe.postMessage(Ne), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Ee
        } catch (ee) {
          return this.broke(`didn't start: ${String(ee)}`), null
        }
        return this.worker.onmessage = ee => {
          const {
            id: Me,
            bytes: Pe,
            inflatedBytes: Be
          } = ee.data, fe = this.waiting.get(Me);
          this.waiting.delete(Me), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === fe || void 0 === fe || fe.resolve({
            bytes: Pe,
            inflatedBytes: Be
          })
        }, this.worker.onerror = ee => {
          this.broke(ee.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const ee = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - ee > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(ee) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${ee}`), this.fail(new Error(`page recording worker failed: ${ee}`))
      }
      fail(ee) {
        var Me;
        this.failure ??= ee, this.stopWatchdog(), null === (Me = this.worker) || void 0 === Me || Me.terminate(), this.worker = null;
        for (const {
            reject: Pe
          }
          of this.waiting.values()) Pe(ee);
        this.waiting.clear()
      }
    }
  },
  42436: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe
    });
    var Be = Pe(42444);

    function fe(ee) {
      const Me = (new TextEncoder).encode(ee);
      return {
        bytes: (0, Be.c)(Me),
        inflatedBytes: Me.byteLength
      }
    }
  },
  42466: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee
    });
    const Be = 20;
    let fe = Date.now() - performance.now();

    function Ee() {
      const ee = performance.now(),
        Me = Date.now();
      return Math.abs(Me - (ee + fe)) > Be && (fe = Me - ee), ee + fe
    }
  },
  42473: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(42479),
      fe = Pe(1363);

    function Ee() {
      return {
        segmentUploadUrl: `${fe.clientSideServerUrls.indexUrl}${Be.m}`,
        manifestUrl: `${fe.clientSideServerUrls.indexUrl}${Be.h}`
      }
    }
  },
  42482: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      f: () => Ee,
      g: () => fe
    });
    const Be = 32768;

    function fe(ee) {
      return (new TextEncoder).encode(ee).byteLength
    }
    const Ee = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ee, Me, Pe, Be) {
        if (this.inFlightBytes + Pe > 49152) return await fetch(ee, Me);
        this.inFlightBytes += Pe, this.countLabel(Be, 1);
        const fe = () => {
          this.inFlightBytes -= Pe, this.countLabel(Be, -1)
        };
        let Ee;
        try {
          Ee = await fetch(ee, {
            ...Me,
            keepalive: !0
          })
        } catch (Qe) {
          var Ne;
          if (fe(), null !== (Ne = Me.signal) && void 0 !== Ne && Ne.aborted) throw Qe;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Qe), await fetch(ee, Me)
        }
        return fe(), Ee
      }
      isInFlight(ee) {
        var Me;
        return (null !== (Me = this.inFlightLabels.get(ee)) && void 0 !== Me ? Me : 0) > 0
      }
      sendBeacon(ee, Me) {
        const Pe = fe(Me);
        return !(this.inFlightBytes + Pe > 57344) && this.beaconSent(navigator.sendBeacon(ee, new Blob([Me], {
          type: "text/plain"
        })), Pe)
      }
      sendUploadBeacon(ee, Me, Pe) {
        return !(this.inFlightBytes + Pe > 40960) && this.beaconSent(navigator.sendBeacon(ee, Me), Pe)
      }
      countLabel(ee, Me) {
        var Pe;
        void 0 !== ee && this.inFlightLabels.set(ee, (null !== (Pe = this.inFlightLabels.get(ee)) && void 0 !== Pe ? Pe : 0) + Me)
      }
      beaconSent(ee, Me) {
        return ee && (this.inFlightBytes += Me, setTimeout((() => {
          this.inFlightBytes -= Me
        }), 1e4)), ee
      }
    }
  },
  42489: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne
    });
    var Be = Pe(42482),
      fe = Pe(1378);
    const Ee = 6e4;
    async function Ne(ee, Me) {
      const Pe = JSON.stringify(Me);
      try {
        const Me = await Be.f.fetch(ee, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: Pe,
          signal: (0, fe.w)(Ee)
        }, (0, Be.g)(Pe));
        return await async function(ee) {
          if (!ee.ok) return 413 === ee.status ? "refused" : "retryLater";
          const Me = await ee.json();
          return "rejected" in Me ? (console.warn(`Session replay manifest refused: ${Me.reason}`), Me.retryable ? "retryLater" : "refused") : "uploaded"
        }(Me)
      } catch (Ne) {
        return console.warn("Session replay manifest upload failed.", Ne), "retryLater"
      }
    }
  },
  42494: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe,
      f: () => Fe
    });
    var Be = Pe(42482);
    const fe = 16384,
      Ee = 100,
      Ne = (0, Be.g)(',"domSegments":[]');

    function Qe(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fe;
      const {
        domSegments: Qe,
        ...Fe
      } = ee.manifest, ge = () => ({
        ...ee,
        manifest: {
          ...Fe,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Ue = (0, Be.g)(JSON.stringify(ge())), Ke = [];
      let ke = {
          request: ge(),
          items: []
        },
        ie = Ue;
      const de = (ee, Me) => {
          var Pe;
          return "domSegments" === Me ? null !== (Pe = ee.manifest.domSegments) && void 0 !== Pe ? Pe : [] : "creatorGrants" === Me ? ee.creatorGrants : ee.manifest[Me]
        },
        me = (ee, Me, Pe) => Pe + (ee.length > 0 ? 1 : "domSegments" === Me.list ? Ne : 0);
      for (const fe of Me) {
        const ee = (0, Be.g)(JSON.stringify(fe.value));
        let Me = de(ke.request, fe.list);
        ke.items.length > 0 && (ie + me(Me, fe, ee) > Pe || Me.length >= Ee) && (Ke.push(ke), ke = {
          request: ge(),
          items: []
        }, ie = Ue, Me = de(ke.request, fe.list)), ie += me(Me, fe, ee), "domSegments" === fe.list && (ke.request.manifest.domSegments = Me), Me.push(fe.value), ke.items.push(fe)
      }
      return Ke.push(ke), Ke
    }

    function Fe(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe;
      return Qe(ee, function(ee) {
        var Me;
        return [...ee.creatorGrants.map((ee => ({
          list: "creatorGrants",
          value: ee
        }))), ...ee.manifest.games.map((ee => ({
          list: "games",
          value: ee
        }))), ...ee.manifest.videoSegments.map((ee => ({
          list: "videoSegments",
          value: ee
        }))), ...ee.manifest.telemetrySegments.map((ee => ({
          list: "telemetrySegments",
          value: ee
        }))), ...(null !== (Me = ee.manifest.domSegments) && void 0 !== Me ? Me : []).map((ee => ({
          list: "domSegments",
          value: ee
        })))]
      }(ee), Me).map((ee => {
        let {
          request: Me
        } = ee;
        return Me
      }))
    }
  },
  42502: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be
    });
    class Be extends Error {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ee), this.status = Me, this.storageCode = Pe
      }
    }
  },
  42479: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      e: () => Fe,
      h: () => fe,
      l: () => Ee,
      m: () => Be,
      p: () => Ne
    });
    const Be = "/index/replay/segment-upload-url",
      fe = "/index/replay/manifest";
    const Ee = 65536;

    function Ne(ee) {
      return {
        count: Math.ceil(ee.segmentDurationMs / ee.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * ee.bitrate / 8 * (ee.partDurationMs / 1e3)) + 32768
      }
    }
    const Qe = 24576,
      Fe = (Math.ceil(Qe / 3), 432e5)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);