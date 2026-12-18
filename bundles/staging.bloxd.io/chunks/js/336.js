export const id = 336;
export const ids = [336];
export const modules = {
  42508: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se
    });
    var Me = Ne(7343);
    const qe = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function ye(ee) {
      return new Promise(((Pe, Ne) => {
        ee.onsuccess = () => {
          Pe(ee.result)
        }, ee.onerror = () => {
          Ne(ee.error)
        }
      }))
    }

    function Ye(ee) {
      return new Promise(((Pe, Ne) => {
        ee.oncomplete = () => {
          Pe()
        }, ee.onerror = () => {
          Ne(ee.error)
        }, ee.onabort = () => {
          var Pe;
          Ne(null !== (Pe = ee.error) && void 0 !== Pe ? Pe : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function te(ee) {
      return IDBKeyRange.bound([ee], [ee, []])
    }

    function le(ee, Pe) {
      return IDBKeyRange.bound([ee, Pe], [ee, Pe, []])
    }
    class se {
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
        this.write(["recordings"], (Pe => {
          Pe.objectStore("recordings").put(ee)
        }))
      }
      putVideoSequence(ee, Pe, Ne) {
        this.write(["recordings", "videoSequences"], (Me => {
          Me.objectStore("recordings").put(ee), Me.objectStore("videoSequences").put({
            recordingId: ee.recordingId,
            segmentId: Pe,
            sequence: Ne
          })
        }))
      }
      appendVideo(ee, Pe) {
        this.write(["videoHeaders", "videoChunks"], (Ne => {
          Ne.objectStore("videoHeaders").put(ee);
          const Me = Ne.objectStore("videoChunks");
          for (const ee of Pe) Me.put(ee)
        }))
      }
      putVideoProgress(ee, Pe) {
        this.write(["videoProgress", "videoChunks"], (Ne => {
          if (Ne.objectStore("videoProgress").put(ee), Pe > 0) {
            const {
              recordingId: Me,
              segmentId: qe
            } = ee;
            Ne.objectStore("videoChunks").delete(IDBKeyRange.bound([Me, qe, 0], [Me, qe, Pe], !1, !0))
          }
        }))
      }
      removeVideoChunks(ee, Pe) {
        this.write(["videoChunks"], (Ne => {
          Ne.objectStore("videoChunks").delete(le(ee, Pe))
        }))
      }
      removeVideo(ee, Pe) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Ne => {
          Ne.objectStore("videoHeaders").delete([ee, Pe]), Ne.objectStore("videoChunks").delete(le(ee, Pe)), Ne.objectStore("videoSequences").delete([ee, Pe]), Ne.objectStore("videoProgress").delete([ee, Pe])
        }))
      }
      putTelemetry(ee) {
        this.write(["telemetry"], (Pe => {
          Pe.objectStore("telemetry").put(ee)
        }))
      }
      removeTelemetry(ee, Pe) {
        this.write(["telemetry"], (Ne => {
          Ne.objectStore("telemetry").delete([ee, Pe])
        }))
      }
      putDom(ee) {
        this.write(["dom"], (Pe => {
          Pe.objectStore("dom").put(ee)
        }))
      }
      queueDom(ee, Pe, Ne) {
        this.write(["recordings", "dom", "domTail"], (Me => {
          Me.objectStore("recordings").put(ee), Me.objectStore("dom").put(Pe), Me.objectStore("domTail").delete(le(Pe.recordingId, Ne))
        }), (Me => {
          console.warn(`Session replay couldn't journal page recording chunk ${Pe.sequence}; a closing tab may lose it.`, Me), this.write(["recordings", "domTail"], (Me => {
            Me.objectStore("recordings").put(ee), Me.objectStore("domTail").delete(le(Pe.recordingId, Ne))
          }))
        }))
      }
      putDomTail(ee) {
        this.tailRecordings.add(ee.recordingId), this.write(["domTail"], (Pe => {
          Pe.objectStore("domTail").put(ee)
        }))
      }
      removeDomTail(ee, Pe) {
        this.write(["domTail"], (Ne => {
          Ne.objectStore("domTail").delete(le(ee, Pe))
        }))
      }
      removeDom(ee, Pe) {
        this.write(["dom"], (Ne => {
          Ne.objectStore("dom").delete([ee, Pe])
        }))
      }
      putTimeline(ee) {
        this.write(["timeline"], (Pe => {
          Pe.objectStore("timeline").put(ee)
        }))
      }
      removeTimeline(ee, Pe) {
        0 !== Pe.length && this.write(["timeline"], (Ne => {
          const Me = Ne.objectStore("timeline");
          for (const qe of Pe) Me.delete([ee, qe])
        }))
      }
      async listRecordings() {
        const ee = await this.open();
        return await ye(ee.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(ee) {
        const Pe = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          Ne = te(ee.recordingId),
          Me = ee => ye(Pe.objectStore(ee).getAll(Ne)),
          [qe, Ye, le, se, Qe, xe, Re, Le] = await Promise.all([Me("videoHeaders"), Me("videoChunks"), Me("videoSequences"), Me("videoProgress"), Me("telemetry"), Me("dom"), Me("domTail"), Me("timeline")]);
        return {
          recording: ee,
          telemetry: Qe,
          dom: xe,
          domTails: Re,
          timeline: Le,
          video: qe.map((ee => {
            var Pe, Ne, Me;
            return {
              header: ee,
              sequence: null !== (Pe = null === (Ne = le.find((Pe => Pe.segmentId === ee.segmentId))) || void 0 === Ne ? void 0 : Ne.sequence) && void 0 !== Pe ? Pe : null,
              progress: null !== (Me = se.find((Pe => Pe.segmentId === ee.segmentId))) && void 0 !== Me ? Me : null,
              chunks: Ye.filter((Pe => Pe.segmentId === ee.segmentId))
            }
          }))
        }
      }
      async deleteRecording(ee) {
        const Pe = (await this.open()).transaction([...qe], "readwrite");
        Pe.objectStore("recordings").delete(ee);
        for (const Ne of qe.slice(1)) Pe.objectStore(Ne).delete(te(ee));
        await Ye(Pe)
      }
      async forgetSent(ee, Pe) {
        const Ne = (await this.open()).transaction([...qe], "readwrite"),
          {
            recordingId: Me
          } = ee;
        Ne.objectStore("recordings").put(ee);
        for (const qe of Pe.videoSegmentIds) Ne.objectStore("videoHeaders").delete([Me, qe]), Ne.objectStore("videoChunks").delete(le(Me, qe)), Ne.objectStore("videoSequences").delete([Me, qe]), Ne.objectStore("videoProgress").delete([Me, qe]);
        for (const qe of Pe.telemetrySequences) Ne.objectStore("telemetry").delete([Me, qe]);
        for (const qe of Pe.domSequences) Ne.objectStore("dom").delete([Me, qe]);
        for (const qe of Pe.domTailChunks) Ne.objectStore("domTail").delete(le(Me, qe));
        for (const qe of Pe.timelineUuids) Ne.objectStore("timeline").delete([Me, qe]);
        await Ye(Ne)
      }
      write(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee => {
          this.fail(ee)
        };
        if (this.failed) return;
        const Me = Me => {
          try {
            var qe;
            const ye = Me.transaction(ee, "readwrite");
            Pe(ye), null === (qe = ye.commit) || void 0 === qe || qe.call(ye), Ye(ye).catch(Ne)
          } catch (ye) {
            Ne(ye)
          }
        };
        null === this.db ? this.open().then(Me, (ee => {
          this.fail(ee)
        })) : Me(this.db)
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
          const Pe = this.db.transaction(["domTail"], "readwrite");
          for (const ee of this.tailRecordings) Pe.objectStore("domTail").delete(te(ee));
          Ye(Pe).catch(ee)
        } catch (Pe) {
          ee(Pe)
        }
      }
      open() {
        return this.opening ??= new Promise(((ee, Pe) => {
          const Ne = indexedDB.open(Me.p, 5);
          Ne.onupgradeneeded = ee => {
            const Pe = Ne.result;
            ee.oldVersion < 1 && (Pe.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), Pe.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), Pe.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), Pe.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), Pe.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), ee.oldVersion < 2 && Pe.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), ee.oldVersion < 3 && Pe.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), ee.oldVersion < 4 && Pe.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), Pe.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let qe = !1;
          Ne.onblocked = () => {
            qe = !0, Pe(new Error("An older tab holds the upload journal at an earlier version"))
          }, Ne.onsuccess = () => {
            qe ? Ne.result.close() : (this.db = Ne.result, this.db.onversionchange = () => {
              var ee;
              this.dropTails(), null === (ee = this.db) || void 0 === ee || ee.close(), this.db = null, this.opening = null
            }, ee(Ne.result))
          }, Ne.onerror = () => {
            Pe(Ne.error)
          }
        })), this.opening
      }
    }
  },
  42469: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => le,
      f: () => ye,
      i: () => te
    });
    var Me = Ne(42452);
    const qe = new TextEncoder;

    function ye(ee, Pe) {
      return new Blob([qe.encode(`${JSON.stringify(ee)}\n`), Pe], {
        type: "text/plain"
      })
    }
    class Ye {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = ee, this.relay = Pe, this.nowMs = Ne, this.refused = !1, this.skipUntilMs = 0
      }
      async send(ee, Pe, Ne, qe, Ye) {
        if (this.goesDirect(Pe, Ne)) return null;
        const te = ye({
            token: this.token,
            contentType: Ne,
            target: ee
          }, Pe),
          le = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: te,
            signal: qe
          };
        let se;
        try {
          const ee = Pe.byteLength <= Me.b ? await Me.c.fetch(this.relay.url, le, te.size, Ne) : await fetch(this.relay.url, le);
          if (!ee.ok) throw new Error(`HTTP ${ee.status}`);
          if (se = await ee.json(), "refused" !== se.outcome && ("forwarded" !== se.outcome || !Number.isInteger(se.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(se)}`)
        } catch (Qe) {
          if (!0 === (null === Ye || void 0 === Ye ? void 0 : Ye.aborted)) throw Qe;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Qe), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === se.outcome ? (console.info(`Session replay's part joiner refused to relay (${se.reason}); uploading straight to storage.`), this.refused = !0, null) : se.status
      }
      beacon(ee, Pe, Ne, Me) {
        if (this.goesDirect(Pe, Ne)) return null;
        const qe = ye({
          token: this.token,
          contentType: Ne,
          target: ee
        }, Pe);
        return Me.sendUploadBeacon(this.relay.url, qe, qe.size)
      }
      goesDirect(ee, Pe) {
        return this.refused || this.nowMs() < this.skipUntilMs || ee.byteLength > this.relay.maxBytes || "video/mp4" === Pe
      }
    }

    function te(ee) {
      return void 0 === (null === ee || void 0 === ee ? void 0 : ee.relay) ? null : new Ye(ee.token, ee.relay)
    }
    class le {
      constructor() {
        this.relays = new Map
      }
      for (ee) {
        let Pe = this.relays.get(ee.recordingId);
        return void 0 === Pe && (Pe = te(ee.partJoiner), this.relays.set(ee.recordingId, Pe)), Pe
      }
    }
  },
  42483: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => me,
      e: () => Le,
      h: () => le
    });
    var Me = Ne(42452),
      qe = Ne(1565),
      ye = Ne(42477);
    const Ye = 1024;

    function te(ee) {
      return 6e4 + Math.ceil(ee / 16384 * 1e3)
    }

    function le(ee, Pe, Ne) {
      const qe = new FormData;
      let ye = Pe.byteLength + Ye;
      for (const [Ye, te] of Object.entries(ee.fields)) qe.append(Ye, te), ye += (0, Me.d)(Ye) + (0, Me.d)(te);
      return qe.append("file", new Blob([Pe], {
        type: Ne
      })), {
        form: qe,
        byteLength: ye
      }
    }

    function se(ee, Pe, Ne) {
      return new ye.c(`Segment ${ee} failed with ${Pe}${null===Ne?"":` (${Ne})`}`, Pe, Ne)
    }

    function Qe(ee) {
      if (ee < 200 || ee > 299) throw se("POST", ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function xe(ee, Pe) {
      if ((ee < 200 || ee > 299) && (!Pe || 412 !== ee)) throw se("PUT", ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function Re(ee) {
      var Pe, Ne;
      if (ee.ok) return null;
      let Me;
      try {
        Me = await ee.text()
      } catch (qe) {
        return console.warn("Session replay couldn't read storage's error answer", qe), null
      }
      return null !== (Pe = null === (Ne = /<Code>([^<]+)<\/Code>/.exec(Me)) || void 0 === Ne ? void 0 : Ne[1]) && void 0 !== Pe ? Pe : null
    }
    class Le {
      constructor(ee) {
        var Pe;
        let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = ee, this.deadline = void 0, this.relay = void 0, this.deadline = Ne.deadline, this.relay = null !== (Pe = Ne.relay) && void 0 !== Pe ? Pe : null
      }
      requestPutUrl(ee) {
        return this.presign(ee)
      }
      requestPostTargets(ee) {
        return this.presign(ee)
      }
      async presign(ee) {
        const Pe = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(ee),
          signal: this.signal(6e4)
        });
        if (!Pe.ok) throw new ye.c(`Segment presign failed with ${Pe.status}`, Pe.status);
        return await Pe.json()
      }
      async put(ee, Pe, Ne, qe) {
        const ye = await this.sendThroughRelay({
          method: "PUT",
          url: ee,
          ifNoneMatch: qe
        }, Pe, Ne);
        if (null !== ye) return void xe(ye, qe);
        const Ye = {
            method: "PUT",
            headers: {
              "Content-Type": Ne,
              ...qe ? {
                "If-None-Match": "*"
              } : {}
            },
            body: Pe,
            signal: this.signal(te(Pe.byteLength))
          },
          le = Pe.byteLength <= Me.b ? await Me.c.fetch(ee, Ye, Pe.byteLength, Ne) : await fetch(ee, Ye);
        xe(le.status, qe, await Re(le))
      }
      async post(ee, Pe, Ne) {
        const qe = await this.sendThroughRelay({
          method: "POST",
          url: ee.url,
          fields: ee.fields
        }, Pe, Ne);
        if (null !== qe) return void Qe(qe);
        const {
          form: ye,
          byteLength: Ye
        } = le(ee, Pe, Ne), se = {
          method: "POST",
          body: ye,
          signal: this.signal(te(Ye))
        }, xe = Ye <= Me.b ? await Me.c.fetch(ee.url, se, Ye, Ne) : await fetch(ee.url, se);
        Qe(xe.status, await Re(xe))
      }
      async sendThroughRelay(ee, Pe, Ne) {
        return null === this.relay ? null : await this.relay.send(ee, Pe, Ne, this.signal(te(Pe.byteLength)), this.deadline)
      }
      signal(ee) {
        const Pe = (0, qe.x)(ee);
        return void 0 === this.deadline ? Pe : (0, qe.q)([this.deadline, Pe])
      }
    }
    class me {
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
  42420: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye
    });
    var Me = Ne(41092),
      qe = Ne.n(Me);

    function ye() {
      return qe()('(()=>{var ee={9:(ee,Pe,Ne)=>{function Me(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function qe(ee){return ee instanceof Uint8Array&&(!Me()||!Buffer.isBuffer(ee))}function ye(ee){return ee instanceof ArrayBuffer}function Ye(ee){return!!Me()&&Buffer.isBuffer(ee)}var te=Ne(12).c,le=Ne(19).b,se="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";Pe.e=function(ee){if(!qe(ee)&&!ye(ee)&&!Ye(ee))throw new TypeError(se);var Pe=!1,Ne=!1;qe(ee)?Pe=!0:ye(ee)&&(Ne=!0,ee=new Uint8Array(ee));var Me,te,Qe,xe=new le(ee),Re=xe.maxCompressedLength();if(Pe?(Me=new Uint8Array(Re),Qe=xe.compressToBuffer(Me)):Ne?(Me=new ArrayBuffer(Re),te=new Uint8Array(Me),Qe=xe.compressToBuffer(te)):(Me=Buffer.alloc(Re),Qe=xe.compressToBuffer(Me)),!Me.slice){var Le=new Uint8Array(Array.prototype.slice.call(Me,0,Qe));if(Pe)return Le;if(Ne)return Le.buffer;throw new Error("Not implemented")}return Me.slice(0,Qe)}},19:(ee,Pe)=>{var Ne=new Array(15);function Me(ee,Pe){return 506832829*ee>>>Pe}function qe(ee,Pe){return ee[Pe]+(ee[Pe+1]<<8)+(ee[Pe+2]<<16)+(ee[Pe+3]<<24)}function ye(ee,Pe,Ne){return ee[Pe]===ee[Ne]&&ee[Pe+1]===ee[Ne+1]&&ee[Pe+2]===ee[Ne+2]&&ee[Pe+3]===ee[Ne+3]}function Ye(ee,Pe,Ne,Me,qe){return Ne<=60?(Me[qe]=Ne-1<<2,qe+=1):Ne<256?(Me[qe]=240,Me[qe+1]=Ne-1,qe+=2):(Me[qe]=244,Me[qe+1]=Ne-1&255,Me[qe+2]=Ne-1>>>8,qe+=3),function(ee,Pe,Ne,Me,qe){var ye;for(ye=0;ye<qe;ye++)Ne[Me+ye]=ee[Pe+ye]}(ee,Pe,Me,qe,Ne),qe+Ne}function te(ee,Pe,Ne,Me){return Me<12&&Ne<2048?(ee[Pe]=1+(Me-4<<2)+(Ne>>>8<<5),ee[Pe+1]=255&Ne,Pe+2):(ee[Pe]=2+(Me-1<<2),ee[Pe+1]=255&Ne,ee[Pe+2]=Ne>>>8,Pe+3)}function le(ee,Pe,Ne,Me){for(;Me>=68;)Pe=te(ee,Pe,Ne,64),Me-=64;return Me>64&&(Pe=te(ee,Pe,Ne,60),Me-=60),te(ee,Pe,Ne,Me)}function se(ee,Pe,te,se,Qe){for(var xe=1;1<<xe<=te&&xe<=14;)xe+=1;var Re=32-(xe-=1);"undefined"===typeof Ne[xe]&&(Ne[xe]=new Uint16Array(1<<xe));var Le,me=Ne[xe];for(Le=0;Le<me.length;Le++)me[Le]=0;var he,ue,He,Xe,de,Ve,Fe,Se,Ze,je,Ke=Pe+te,ze=Pe,We=Pe,ke=!0;if(te>=15)for(he=Ke-15,He=Me(qe(ee,Pe+=1),Re);ke;){Ve=32,Xe=Pe;do{if(ue=He,Fe=Ve>>>5,Ve+=1,Xe=(Pe=Xe)+Fe,Pe>he){ke=!1;break}He=Me(qe(ee,Xe),Re),de=ze+me[ue],me[ue]=Pe-ze}while(!ye(ee,Pe,de));if(!ke)break;Qe=Ye(ee,We,Pe-We,se,Qe);do{for(Se=Pe,Ze=4;Pe+Ze<Ke&&ee[Pe+Ze]===ee[de+Ze];)Ze+=1;if(Pe+=Ze,Qe=le(se,Qe,Se-de,Ze),We=Pe,Pe>=he){ke=!1;break}me[Me(qe(ee,Pe-1),Re)]=Pe-1-ze,de=ze+me[je=Me(qe(ee,Pe),Re)],me[je]=Pe-ze}while(ye(ee,Pe,de));if(!ke)break;He=Me(qe(ee,Pe+=1),Re)}return We<Ke&&(Qe=Ye(ee,We,Ke-We,se,Qe)),Qe}function Qe(ee){this.array=ee}Qe.prototype.maxCompressedLength=function(){var ee=this.array.length;return 32+ee+Math.floor(ee/6)},Qe.prototype.compressToBuffer=function(ee){var Pe,Ne=this.array,Me=Ne.length,qe=0,ye=0;for(ye=function(ee,Pe,Ne){do{Pe[Ne]=127&ee,(ee>>>=7)>0&&(Pe[Ne]+=128),Ne+=1}while(ee>0);return Ne}(Me,ee,ye);qe<Me;)ye=se(Ne,qe,Pe=Math.min(Me-qe,65536),ee,ye),qe+=Pe;return ye},Pe.b=Qe},12:(ee,Pe)=>{var Ne=[0,255,65535,16777215,4294967295];function Me(ee,Pe,Ne,Me,qe){var ye;for(ye=0;ye<qe;ye++)Ne[Me+ye]=ee[Pe+ye]}function qe(ee,Pe,Ne,Me){var qe;for(qe=0;qe<Me;qe++)ee[Pe+qe]=ee[Pe-Ne+qe]}function ye(ee){this.array=ee,this.pos=0}ye.prototype.readUncompressedLength=function(){for(var ee,Pe,Ne=0,Me=0;Me<32&&this.pos<this.array.length;){if(ee=this.array[this.pos],this.pos+=1,(Pe=127&ee)<<Me>>>Me!==Pe)return-1;if(Ne|=Pe<<Me,ee<128)return Ne;Me+=7}return-1},ye.prototype.uncompressToBuffer=function(ee){for(var Pe,ye,Ye,te,le=this.array,se=le.length,Qe=this.pos,xe=0;Qe<le.length;)if(Pe=le[Qe],Qe+=1,0===(3&Pe)){if((ye=1+(Pe>>>2))>60){if(Qe+3>=se)return!1;Ye=ye-60,ye=1+((ye=le[Qe]+(le[Qe+1]<<8)+(le[Qe+2]<<16)+(le[Qe+3]<<24))&Ne[Ye]),Qe+=Ye}if(Qe+ye>se)return!1;Me(le,Qe,ee,xe,ye),Qe+=ye,xe+=ye}else{switch(3&Pe){case 1:ye=4+(Pe>>>2&7),te=le[Qe]+(Pe>>>5<<8),Qe+=1;break;case 2:if(Qe+1>=se)return!1;ye=1+(Pe>>>2),te=le[Qe]+(le[Qe+1]<<8),Qe+=2;break;case 3:if(Qe+3>=se)return!1;ye=1+(Pe>>>2),te=le[Qe]+(le[Qe+1]<<8)+(le[Qe+2]<<16)+(le[Qe+3]<<24),Qe+=4}if(0===te||te>xe)return!1;qe(ee,xe,te,ye),xe+=ye}return!0},Pe.c=ye}},Pe={};var Ne=function Ne(Me){var qe=Pe[Me];if(void 0!==qe)return qe.exports;var ye=Pe[Me]={exports:{}};return ee[Me](ye,ye.exports,Ne),ye.exports}(9);function Me(ee){const Pe=(new TextEncoder).encode(ee);return{bytes:(0,Ne.e)(Pe),inflatedBytes:Pe.byteLength}}const qe=self;self.onmessage=ee=>{const{id:Pe,text:Ne}=ee.data,ye={id:Pe,...Me(Ne)};qe.postMessage(ye,[ye.bytes.buffer])}})();', "Worker", void 0, Ne.p + "replayDomChunk.worker.f48e5984.worker.js")
    }
    class Ye {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = ee, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(ee) {
        return new Promise(((Pe, Ne) => {
          var Me;
          const qe = null !== (Me = this.worker) && void 0 !== Me ? Me : this.start();
          if (null === qe) return void Ne(this.failure);
          const ye = this.nextId++;
          this.waiting.set(ye, {
            resolve: Pe,
            reject: Ne
          });
          const Ye = {
            id: ye,
            text: ee
          };
          qe.postMessage(Ye), this.watchdog ??= this.startWatchdog()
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
          this.worker = new ye
        } catch (ee) {
          return this.broke(`didn't start: ${String(ee)}`), null
        }
        return this.worker.onmessage = ee => {
          const {
            id: Pe,
            bytes: Ne,
            inflatedBytes: Me
          } = ee.data, qe = this.waiting.get(Pe);
          this.waiting.delete(Pe), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === qe || void 0 === qe || qe.resolve({
            bytes: Ne,
            inflatedBytes: Me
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
        var Pe;
        this.failure ??= ee, this.stopWatchdog(), null === (Pe = this.worker) || void 0 === Pe || Pe.terminate(), this.worker = null;
        for (const {
            reject: Ne
          }
          of this.waiting.values()) Ne(ee);
        this.waiting.clear()
      }
    }
  },
  42401: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe
    });
    var Me = Ne(42406);

    function qe(ee) {
      const Pe = (new TextEncoder).encode(ee);
      return {
        bytes: (0, Me.c)(Pe),
        inflatedBytes: Pe.byteLength
      }
    }
  },
  42429: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye
    });
    const Me = 20;
    let qe = Date.now() - performance.now();

    function ye() {
      const ee = performance.now(),
        Pe = Date.now();
      return Math.abs(Pe - (ee + qe)) > Me && (qe = Pe - ee), ee + qe
    }
  },
  42437: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(42439),
      qe = Ne(42448),
      ye = Ne(1541);

    function Ye() {
      return {
        segmentUploadUrl: `${ye.clientSideServerUrls.indexUrl}${Me.m}`,
        manifestUrl: `${ye.clientSideServerUrls.indexUrl}${Me.h}`,
        timeline: {
          url: `${ye.clientSideServerUrls.indexUrl}${qe.n}`,
          maxEvents: qe.e,
          maxBodyBytes: qe.b
        }
      }
    }
  },
  42452: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      c: () => Ye,
      d: () => ye
    });
    var Me = Ne(2289);
    const qe = 32768;

    function ye(ee) {
      return (new TextEncoder).encode(ee).byteLength
    }
    const Ye = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ee, Pe, Ne, qe, ye) {
        if (this.inFlightBytes + Ne > 49152) return await fetch(ee, Pe);
        this.inFlightBytes += Ne, this.countLabel(qe, 1), null === ye || void 0 === ye || ye(!0);
        const Ye = () => {
          this.inFlightBytes -= Ne, this.countLabel(qe, -1)
        };
        let te;
        try {
          te = await fetch(ee, {
            ...Pe,
            keepalive: !0
          })
        } catch (se) {
          var le;
          if (Ye(), null !== (le = Pe.signal) && void 0 !== le && le.aborted || (0, Me.c)()) throw se;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", se), null === ye || void 0 === ye || ye(!1), await fetch(ee, Pe)
        }
        return Ye(), te
      }
      isInFlight(ee) {
        var Pe;
        return (null !== (Pe = this.inFlightLabels.get(ee)) && void 0 !== Pe ? Pe : 0) > 0
      }
      sendBeacon(ee, Pe) {
        const Ne = ye(Pe);
        return !(this.inFlightBytes + Ne > 57344) && this.beaconSent(navigator.sendBeacon(ee, new Blob([Pe], {
          type: "text/plain"
        })), Ne)
      }
      sendUploadBeacon(ee, Pe, Ne) {
        return !(this.inFlightBytes + Ne > 40960) && this.beaconSent(navigator.sendBeacon(ee, Pe), Ne)
      }
      countLabel(ee, Pe) {
        var Ne;
        void 0 !== ee && this.inFlightLabels.set(ee, (null !== (Ne = this.inFlightLabels.get(ee)) && void 0 !== Ne ? Ne : 0) + Pe)
      }
      beaconSent(ee, Pe) {
        return ee && (this.inFlightBytes += Pe, setTimeout((() => {
          this.inFlightBytes -= Pe
        }), 1e4)), ee
      }
    }
  },
  42459: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye
    });
    var Me = Ne(42452),
      qe = Ne(1565);
    const ye = 6e4;
    async function Ye(ee, Pe) {
      const Ne = JSON.stringify(Pe);
      try {
        const Pe = await Me.c.fetch(ee, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: Ne,
          signal: (0, qe.x)(ye)
        }, (0, Me.d)(Ne));
        return await async function(ee) {
          if (!ee.ok) return 413 === ee.status ? "refused" : "retryLater";
          const Pe = await ee.json();
          return "rejected" in Pe ? (console.warn(`Session replay manifest refused: ${Pe.reason}`), Pe.retryable ? "retryLater" : "refused") : "uploaded"
        }(Pe)
      } catch (Ye) {
        return console.warn("Session replay manifest upload failed.", Ye), "retryLater"
      }
    }
  },
  42463: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      e: () => le
    });
    var Me = Ne(42452);
    const qe = 16384,
      ye = 100,
      Ye = (0, Me.d)(',"domSegments":[]');

    function te(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qe;
      const {
        domSegments: te,
        ...le
      } = ee.manifest, se = () => ({
        ...ee,
        manifest: {
          ...le,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Qe = (0, Me.d)(JSON.stringify(se())), xe = [];
      let Re = {
          request: se(),
          items: []
        },
        Le = Qe;
      const me = (ee, Pe) => {
          var Ne;
          return "domSegments" === Pe ? null !== (Ne = ee.manifest.domSegments) && void 0 !== Ne ? Ne : [] : "creatorGrants" === Pe ? ee.creatorGrants : ee.manifest[Pe]
        },
        he = (ee, Pe, Ne) => Ne + (ee.length > 0 ? 1 : "domSegments" === Pe.list ? Ye : 0);
      for (const qe of Pe) {
        const ee = (0, Me.d)(JSON.stringify(qe.value));
        let Pe = me(Re.request, qe.list);
        Re.items.length > 0 && (Le + he(Pe, qe, ee) > Ne || Pe.length >= ye) && (xe.push(Re), Re = {
          request: se(),
          items: []
        }, Le = Qe, Pe = me(Re.request, qe.list)), Le += he(Pe, qe, ee), "domSegments" === qe.list && (Re.request.manifest.domSegments = Pe), Pe.push(qe.value), Re.items.push(qe)
      }
      return xe.push(Re), xe
    }

    function le(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qe;
      return te(ee, function(ee) {
        var Pe;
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
        }))), ...(null !== (Pe = ee.manifest.domSegments) && void 0 !== Pe ? Pe : []).map((ee => ({
          list: "domSegments",
          value: ee
        })))]
      }(ee), Pe).map((ee => {
        let {
          request: Pe
        } = ee;
        return Pe
      }))
    }
  },
  42477: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me
    });
    class Me extends Error {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ee), this.status = Pe, this.storageCode = Ne
      }
    }
  },
  42448: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      e: () => ye,
      i: () => Ye,
      m: () => te,
      n: () => Me
    });
    const Me = "/index/replay/timeline",
      qe = 102400,
      ye = 100,
      Ye = 64,
      te = 32768
  },
  42439: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      d: () => le,
      h: () => qe,
      j: () => ye,
      m: () => Me,
      o: () => Ye
    });
    const Me = "/index/replay/segment-upload-url",
      qe = "/index/replay/manifest";
    const ye = 65536;

    function Ye(ee) {
      return {
        count: Math.ceil(ee.segmentDurationMs / ee.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * ee.bitrate / 8 * (ee.partDurationMs / 1e3)) + 32768
      }
    }
    const te = 24576,
      le = (Math.ceil(te / 3), 432e5)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);