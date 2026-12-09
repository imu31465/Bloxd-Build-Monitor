export const id = 318;
export const ids = [318];
export const modules = {
  43976: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => re
    });
    var le = je(6379);
    const Me = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function ae(ee) {
      return new Promise(((Qe, je) => {
        ee.onsuccess = () => {
          Qe(ee.result)
        }, ee.onerror = () => {
          je(ee.error)
        }
      }))
    }

    function Re(ee) {
      return new Promise(((Qe, je) => {
        ee.oncomplete = () => {
          Qe()
        }, ee.onerror = () => {
          je(ee.error)
        }, ee.onabort = () => {
          var Qe;
          je(null !== (Qe = ee.error) && void 0 !== Qe ? Qe : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function ne(ee) {
      return IDBKeyRange.bound([ee], [ee, []])
    }

    function Ye(ee, Qe) {
      return IDBKeyRange.bound([ee, Qe], [ee, Qe, []])
    }
    class re {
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
        this.write(["recordings"], (Qe => {
          Qe.objectStore("recordings").put(ee)
        }))
      }
      putVideoSequence(ee, Qe, je) {
        this.write(["recordings", "videoSequences"], (le => {
          le.objectStore("recordings").put(ee), le.objectStore("videoSequences").put({
            recordingId: ee.recordingId,
            segmentId: Qe,
            sequence: je
          })
        }))
      }
      appendVideo(ee, Qe) {
        this.write(["videoHeaders", "videoChunks"], (je => {
          je.objectStore("videoHeaders").put(ee);
          const le = je.objectStore("videoChunks");
          for (const ee of Qe) le.put(ee)
        }))
      }
      putVideoProgress(ee, Qe) {
        this.write(["videoProgress", "videoChunks"], (je => {
          if (je.objectStore("videoProgress").put(ee), Qe > 0) {
            const {
              recordingId: le,
              segmentId: Me
            } = ee;
            je.objectStore("videoChunks").delete(IDBKeyRange.bound([le, Me, 0], [le, Me, Qe], !1, !0))
          }
        }))
      }
      removeVideoChunks(ee, Qe) {
        this.write(["videoChunks"], (je => {
          je.objectStore("videoChunks").delete(Ye(ee, Qe))
        }))
      }
      removeVideo(ee, Qe) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (je => {
          je.objectStore("videoHeaders").delete([ee, Qe]), je.objectStore("videoChunks").delete(Ye(ee, Qe)), je.objectStore("videoSequences").delete([ee, Qe]), je.objectStore("videoProgress").delete([ee, Qe])
        }))
      }
      putTelemetry(ee) {
        this.write(["telemetry"], (Qe => {
          Qe.objectStore("telemetry").put(ee)
        }))
      }
      removeTelemetry(ee, Qe) {
        this.write(["telemetry"], (je => {
          je.objectStore("telemetry").delete([ee, Qe])
        }))
      }
      putDom(ee) {
        this.write(["dom"], (Qe => {
          Qe.objectStore("dom").put(ee)
        }))
      }
      queueDom(ee, Qe, je) {
        this.write(["recordings", "dom", "domTail"], (le => {
          le.objectStore("recordings").put(ee), le.objectStore("dom").put(Qe), le.objectStore("domTail").delete(Ye(Qe.recordingId, je))
        }), (le => {
          console.warn(`Session replay couldn't journal page recording chunk ${Qe.sequence}; a closing tab may lose it.`, le), this.write(["recordings", "domTail"], (le => {
            le.objectStore("recordings").put(ee), le.objectStore("domTail").delete(Ye(Qe.recordingId, je))
          }))
        }))
      }
      putDomTail(ee) {
        this.tailRecordings.add(ee.recordingId), this.write(["domTail"], (Qe => {
          Qe.objectStore("domTail").put(ee)
        }))
      }
      removeDomTail(ee, Qe) {
        this.write(["domTail"], (je => {
          je.objectStore("domTail").delete(Ye(ee, Qe))
        }))
      }
      removeDom(ee, Qe) {
        this.write(["dom"], (je => {
          je.objectStore("dom").delete([ee, Qe])
        }))
      }
      putTimeline(ee) {
        this.write(["timeline"], (Qe => {
          Qe.objectStore("timeline").put(ee)
        }))
      }
      removeTimeline(ee, Qe) {
        0 !== Qe.length && this.write(["timeline"], (je => {
          const le = je.objectStore("timeline");
          for (const Me of Qe) le.delete([ee, Me])
        }))
      }
      async listRecordings() {
        const ee = await this.open();
        return await ae(ee.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(ee) {
        const Qe = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          je = ne(ee.recordingId),
          le = ee => ae(Qe.objectStore(ee).getAll(je)),
          [Me, Re, Ye, re, oe, Ke, ie, Ae] = await Promise.all([le("videoHeaders"), le("videoChunks"), le("videoSequences"), le("videoProgress"), le("telemetry"), le("dom"), le("domTail"), le("timeline")]);
        return {
          recording: ee,
          telemetry: oe,
          dom: Ke,
          domTails: ie,
          timeline: Ae,
          video: Me.map((ee => {
            var Qe, je, le;
            return {
              header: ee,
              sequence: null !== (Qe = null === (je = Ye.find((Qe => Qe.segmentId === ee.segmentId))) || void 0 === je ? void 0 : je.sequence) && void 0 !== Qe ? Qe : null,
              progress: null !== (le = re.find((Qe => Qe.segmentId === ee.segmentId))) && void 0 !== le ? le : null,
              chunks: Re.filter((Qe => Qe.segmentId === ee.segmentId))
            }
          }))
        }
      }
      async deleteRecording(ee) {
        const Qe = (await this.open()).transaction([...Me], "readwrite");
        Qe.objectStore("recordings").delete(ee);
        for (const je of Me.slice(1)) Qe.objectStore(je).delete(ne(ee));
        await Re(Qe)
      }
      async forgetSent(ee, Qe) {
        const je = (await this.open()).transaction([...Me], "readwrite"),
          {
            recordingId: le
          } = ee;
        je.objectStore("recordings").put(ee);
        for (const Me of Qe.videoSegmentIds) je.objectStore("videoHeaders").delete([le, Me]), je.objectStore("videoChunks").delete(Ye(le, Me)), je.objectStore("videoSequences").delete([le, Me]), je.objectStore("videoProgress").delete([le, Me]);
        for (const Me of Qe.telemetrySequences) je.objectStore("telemetry").delete([le, Me]);
        for (const Me of Qe.domSequences) je.objectStore("dom").delete([le, Me]);
        for (const Me of Qe.domTailChunks) je.objectStore("domTail").delete(Ye(le, Me));
        for (const Me of Qe.timelineUuids) je.objectStore("timeline").delete([le, Me]);
        await Re(je)
      }
      write(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee => {
          this.fail(ee)
        };
        if (this.failed) return;
        const le = le => {
          try {
            var Me;
            const ae = le.transaction(ee, "readwrite");
            Qe(ae), null === (Me = ae.commit) || void 0 === Me || Me.call(ae), Re(ae).catch(je)
          } catch (ae) {
            je(ae)
          }
        };
        null === this.db ? this.open().then(le, (ee => {
          this.fail(ee)
        })) : le(this.db)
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
          const Qe = this.db.transaction(["domTail"], "readwrite");
          for (const ee of this.tailRecordings) Qe.objectStore("domTail").delete(ne(ee));
          Re(Qe).catch(ee)
        } catch (Qe) {
          ee(Qe)
        }
      }
      open() {
        return this.opening ??= new Promise(((ee, Qe) => {
          const je = indexedDB.open(le.k, 5);
          je.onupgradeneeded = ee => {
            const Qe = je.result;
            ee.oldVersion < 1 && (Qe.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), Qe.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), Qe.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), Qe.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), Qe.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), ee.oldVersion < 2 && Qe.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), ee.oldVersion < 3 && Qe.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), ee.oldVersion < 4 && Qe.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), Qe.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let Me = !1;
          je.onblocked = () => {
            Me = !0, Qe(new Error("An older tab holds the upload journal at an earlier version"))
          }, je.onsuccess = () => {
            Me ? je.result.close() : (this.db = je.result, this.db.onversionchange = () => {
              var ee;
              this.dropTails(), null === (ee = this.db) || void 0 === ee || ee.close(), this.db = null, this.opening = null
            }, ee(je.result))
          }, je.onerror = () => {
            Qe(je.error)
          }
        })), this.opening
      }
    }
  },
  43932: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ye,
      e: () => ae,
      g: () => ne
    });
    var le = je(43917);
    const Me = new TextEncoder;

    function ae(ee, Qe) {
      return new Blob([Me.encode(`${JSON.stringify(ee)}\n`), Qe], {
        type: "text/plain"
      })
    }
    class Re {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = ee, this.relay = Qe, this.nowMs = je, this.refused = !1, this.skipUntilMs = 0
      }
      async send(ee, Qe, je, Me, Re) {
        if (this.goesDirect(Qe, je)) return null;
        const ne = ae({
            token: this.token,
            contentType: je,
            target: ee
          }, Qe),
          Ye = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: ne,
            signal: Me
          };
        let re;
        try {
          const ee = Qe.byteLength <= le.e ? await le.i.fetch(this.relay.url, Ye, ne.size, je) : await fetch(this.relay.url, Ye);
          if (!ee.ok) throw new Error(`HTTP ${ee.status}`);
          if (re = await ee.json(), "refused" !== re.outcome && ("forwarded" !== re.outcome || !Number.isInteger(re.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(re)}`)
        } catch (oe) {
          if (!0 === (null === Re || void 0 === Re ? void 0 : Re.aborted)) throw oe;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", oe), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === re.outcome ? (console.info(`Session replay's part joiner refused to relay (${re.reason}); uploading straight to storage.`), this.refused = !0, null) : re.status
      }
      beacon(ee, Qe, je, le) {
        if (this.goesDirect(Qe, je)) return null;
        const Me = ae({
          token: this.token,
          contentType: je,
          target: ee
        }, Qe);
        return le.sendUploadBeacon(this.relay.url, Me, Me.size)
      }
      goesDirect(ee, Qe) {
        return this.refused || this.nowMs() < this.skipUntilMs || ee.byteLength > this.relay.maxBytes || "video/mp4" === Qe
      }
    }

    function ne(ee) {
      return void 0 === (null === ee || void 0 === ee ? void 0 : ee.relay) ? null : new Re(ee.token, ee.relay)
    }
    class Ye {
      constructor() {
        this.relays = new Map
      }
      for (ee) {
        let Qe = this.relays.get(ee.recordingId);
        return void 0 === Qe && (Qe = ne(ee.partJoiner), this.relays.set(ee.recordingId, Qe)), Qe
      }
    }
  },
  43948: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => we,
      f: () => Ae,
      j: () => Ye
    });
    var le = je(43917),
      Me = je(1441),
      ae = je(43941);
    const Re = 1024;

    function ne(ee) {
      return 6e4 + Math.ceil(ee / 16384 * 1e3)
    }

    function Ye(ee, Qe, je) {
      const Me = new FormData;
      let ae = Qe.byteLength + Re;
      for (const [Re, ne] of Object.entries(ee.fields)) Me.append(Re, ne), ae += (0, le.k)(Re) + (0, le.k)(ne);
      return Me.append("file", new Blob([Qe], {
        type: je
      })), {
        form: Me,
        byteLength: ae
      }
    }

    function re(ee, Qe, je) {
      return new ae.c(`Segment ${ee} failed with ${Qe}${null===je?"":` (${je})`}`, Qe, je)
    }

    function oe(ee) {
      if (ee < 200 || ee > 299) throw re("POST", ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Ke(ee, Qe) {
      if ((ee < 200 || ee > 299) && (!Qe || 412 !== ee)) throw re("PUT", ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function ie(ee) {
      var Qe, je;
      if (ee.ok) return null;
      let le;
      try {
        le = await ee.text()
      } catch (Me) {
        return console.warn("Session replay couldn't read storage's error answer", Me), null
      }
      return null !== (Qe = null === (je = /<Code>([^<]+)<\/Code>/.exec(le)) || void 0 === je ? void 0 : je[1]) && void 0 !== Qe ? Qe : null
    }
    class Ae {
      constructor(ee) {
        var Qe;
        let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = ee, this.deadline = void 0, this.relay = void 0, this.deadline = je.deadline, this.relay = null !== (Qe = je.relay) && void 0 !== Qe ? Qe : null
      }
      requestPutUrl(ee) {
        return this.presign(ee)
      }
      requestPostTargets(ee) {
        return this.presign(ee)
      }
      async presign(ee) {
        const Qe = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(ee),
          signal: this.signal(6e4)
        });
        if (!Qe.ok) throw new ae.c(`Segment presign failed with ${Qe.status}`, Qe.status);
        return await Qe.json()
      }
      async put(ee, Qe, je, Me) {
        const ae = await this.sendThroughRelay({
          method: "PUT",
          url: ee,
          ifNoneMatch: Me
        }, Qe, je);
        if (null !== ae) return void Ke(ae, Me);
        const Re = {
            method: "PUT",
            headers: {
              "Content-Type": je,
              ...Me ? {
                "If-None-Match": "*"
              } : {}
            },
            body: Qe,
            signal: this.signal(ne(Qe.byteLength))
          },
          Ye = Qe.byteLength <= le.e ? await le.i.fetch(ee, Re, Qe.byteLength, je) : await fetch(ee, Re);
        Ke(Ye.status, Me, await ie(Ye))
      }
      async post(ee, Qe, je) {
        const Me = await this.sendThroughRelay({
          method: "POST",
          url: ee.url,
          fields: ee.fields
        }, Qe, je);
        if (null !== Me) return void oe(Me);
        const {
          form: ae,
          byteLength: Re
        } = Ye(ee, Qe, je), re = {
          method: "POST",
          body: ae,
          signal: this.signal(ne(Re))
        }, Ke = Re <= le.e ? await le.i.fetch(ee.url, re, Re, je) : await fetch(ee.url, re);
        oe(Ke.status, await ie(Ke))
      }
      async sendThroughRelay(ee, Qe, je) {
        return null === this.relay ? null : await this.relay.send(ee, Qe, je, this.signal(ne(Qe.byteLength)), this.deadline)
      }
      signal(ee) {
        const Qe = (0, Me.A)(ee);
        return void 0 === this.deadline ? Qe : (0, Me.p)([this.deadline, Qe])
      }
    }
    class we {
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
  43892: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re
    });
    var le = je(39308),
      Me = je.n(le);

    function ae() {
      return Me()('(()=>{var ee={16:(ee,Qe,je)=>{function le(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Me(ee){return ee instanceof Uint8Array&&(!le()||!Buffer.isBuffer(ee))}function ae(ee){return ee instanceof ArrayBuffer}function Re(ee){return!!le()&&Buffer.isBuffer(ee)}var ne=je(18).d,Ye=je(22).e,re="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";Qe.b=function(ee){if(!Me(ee)&&!ae(ee)&&!Re(ee))throw new TypeError(re);var Qe=!1,je=!1;Me(ee)?Qe=!0:ae(ee)&&(je=!0,ee=new Uint8Array(ee));var le,ne,oe,Ke=new Ye(ee),ie=Ke.maxCompressedLength();if(Qe?(le=new Uint8Array(ie),oe=Ke.compressToBuffer(le)):je?(le=new ArrayBuffer(ie),ne=new Uint8Array(le),oe=Ke.compressToBuffer(ne)):(le=Buffer.alloc(ie),oe=Ke.compressToBuffer(le)),!le.slice){var Ae=new Uint8Array(Array.prototype.slice.call(le,0,oe));if(Qe)return Ae;if(je)return Ae.buffer;throw new Error("Not implemented")}return le.slice(0,oe)}},22:(ee,Qe)=>{var je=new Array(15);function le(ee,Qe){return 506832829*ee>>>Qe}function Me(ee,Qe){return ee[Qe]+(ee[Qe+1]<<8)+(ee[Qe+2]<<16)+(ee[Qe+3]<<24)}function ae(ee,Qe,je){return ee[Qe]===ee[je]&&ee[Qe+1]===ee[je+1]&&ee[Qe+2]===ee[je+2]&&ee[Qe+3]===ee[je+3]}function Re(ee,Qe,je,le,Me){return je<=60?(le[Me]=je-1<<2,Me+=1):je<256?(le[Me]=240,le[Me+1]=je-1,Me+=2):(le[Me]=244,le[Me+1]=je-1&255,le[Me+2]=je-1>>>8,Me+=3),function(ee,Qe,je,le,Me){var ae;for(ae=0;ae<Me;ae++)je[le+ae]=ee[Qe+ae]}(ee,Qe,le,Me,je),Me+je}function ne(ee,Qe,je,le){return le<12&&je<2048?(ee[Qe]=1+(le-4<<2)+(je>>>8<<5),ee[Qe+1]=255&je,Qe+2):(ee[Qe]=2+(le-1<<2),ee[Qe+1]=255&je,ee[Qe+2]=je>>>8,Qe+3)}function Ye(ee,Qe,je,le){for(;le>=68;)Qe=ne(ee,Qe,je,64),le-=64;return le>64&&(Qe=ne(ee,Qe,je,60),le-=60),ne(ee,Qe,je,le)}function re(ee,Qe,ne,re,oe){for(var Ke=1;1<<Ke<=ne&&Ke<=14;)Ke+=1;var ie=32-(Ke-=1);"undefined"===typeof je[Ke]&&(je[Ke]=new Uint16Array(1<<Ke));var Ae,we=je[Ke];for(Ae=0;Ae<we.length;Ae++)we[Ae]=0;var fe,Ne,Pe,me,pe,ce,ve,Se,he,Ge,Fe=Qe+ne,ge=Qe,te=Qe,Be=!0;if(ne>=15)for(fe=Fe-15,Pe=le(Me(ee,Qe+=1),ie);Be;){ce=32,me=Qe;do{if(Ne=Pe,ve=ce>>>5,ce+=1,me=(Qe=me)+ve,Qe>fe){Be=!1;break}Pe=le(Me(ee,me),ie),pe=ge+we[Ne],we[Ne]=Qe-ge}while(!ae(ee,Qe,pe));if(!Be)break;oe=Re(ee,te,Qe-te,re,oe);do{for(Se=Qe,he=4;Qe+he<Fe&&ee[Qe+he]===ee[pe+he];)he+=1;if(Qe+=he,oe=Ye(re,oe,Se-pe,he),te=Qe,Qe>=fe){Be=!1;break}we[le(Me(ee,Qe-1),ie)]=Qe-1-ge,pe=ge+we[Ge=le(Me(ee,Qe),ie)],we[Ge]=Qe-ge}while(ae(ee,Qe,pe));if(!Be)break;Pe=le(Me(ee,Qe+=1),ie)}return te<Fe&&(oe=Re(ee,te,Fe-te,re,oe)),oe}function oe(ee){this.array=ee}oe.prototype.maxCompressedLength=function(){var ee=this.array.length;return 32+ee+Math.floor(ee/6)},oe.prototype.compressToBuffer=function(ee){var Qe,je=this.array,le=je.length,Me=0,ae=0;for(ae=function(ee,Qe,je){do{Qe[je]=127&ee,(ee>>>=7)>0&&(Qe[je]+=128),je+=1}while(ee>0);return je}(le,ee,ae);Me<le;)ae=re(je,Me,Qe=Math.min(le-Me,65536),ee,ae),Me+=Qe;return ae},Qe.e=oe},18:(ee,Qe)=>{var je=[0,255,65535,16777215,4294967295];function le(ee,Qe,je,le,Me){var ae;for(ae=0;ae<Me;ae++)je[le+ae]=ee[Qe+ae]}function Me(ee,Qe,je,le){var Me;for(Me=0;Me<le;Me++)ee[Qe+Me]=ee[Qe-je+Me]}function ae(ee){this.array=ee,this.pos=0}ae.prototype.readUncompressedLength=function(){for(var ee,Qe,je=0,le=0;le<32&&this.pos<this.array.length;){if(ee=this.array[this.pos],this.pos+=1,(Qe=127&ee)<<le>>>le!==Qe)return-1;if(je|=Qe<<le,ee<128)return je;le+=7}return-1},ae.prototype.uncompressToBuffer=function(ee){for(var Qe,ae,Re,ne,Ye=this.array,re=Ye.length,oe=this.pos,Ke=0;oe<Ye.length;)if(Qe=Ye[oe],oe+=1,0===(3&Qe)){if((ae=1+(Qe>>>2))>60){if(oe+3>=re)return!1;Re=ae-60,ae=1+((ae=Ye[oe]+(Ye[oe+1]<<8)+(Ye[oe+2]<<16)+(Ye[oe+3]<<24))&je[Re]),oe+=Re}if(oe+ae>re)return!1;le(Ye,oe,ee,Ke,ae),oe+=ae,Ke+=ae}else{switch(3&Qe){case 1:ae=4+(Qe>>>2&7),ne=Ye[oe]+(Qe>>>5<<8),oe+=1;break;case 2:if(oe+1>=re)return!1;ae=1+(Qe>>>2),ne=Ye[oe]+(Ye[oe+1]<<8),oe+=2;break;case 3:if(oe+3>=re)return!1;ae=1+(Qe>>>2),ne=Ye[oe]+(Ye[oe+1]<<8)+(Ye[oe+2]<<16)+(Ye[oe+3]<<24),oe+=4}if(0===ne||ne>Ke)return!1;Me(ee,Ke,ne,ae),Ke+=ae}return!0},Qe.d=ae}},Qe={};var je=function je(le){var Me=Qe[le];if(void 0!==Me)return Me.exports;var ae=Qe[le]={exports:{}};return ee[le](ae,ae.exports,je),ae.exports}(16);function le(ee){const Qe=(new TextEncoder).encode(ee);return{bytes:(0,je.b)(Qe),inflatedBytes:Qe.byteLength}}const Me=self;self.onmessage=ee=>{const{id:Qe,text:je}=ee.data,ae={id:Qe,...le(je)};Me.postMessage(ae,[ae.bytes.buffer])}})();', "Worker", void 0, je.p + "replayDomChunk.worker.d81d1ff3.worker.js")
    }
    class Re {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = ee, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(ee) {
        return new Promise(((Qe, je) => {
          var le;
          const Me = null !== (le = this.worker) && void 0 !== le ? le : this.start();
          if (null === Me) return void je(this.failure);
          const ae = this.nextId++;
          this.waiting.set(ae, {
            resolve: Qe,
            reject: je
          });
          const Re = {
            id: ae,
            text: ee
          };
          Me.postMessage(Re), this.watchdog ??= this.startWatchdog()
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
          this.worker = new ae
        } catch (ee) {
          return this.broke(`didn't start: ${String(ee)}`), null
        }
        return this.worker.onmessage = ee => {
          const {
            id: Qe,
            bytes: je,
            inflatedBytes: le
          } = ee.data, Me = this.waiting.get(Qe);
          this.waiting.delete(Qe), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Me || void 0 === Me || Me.resolve({
            bytes: je,
            inflatedBytes: le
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
        var Qe;
        this.failure ??= ee, this.stopWatchdog(), null === (Qe = this.worker) || void 0 === Qe || Qe.terminate(), this.worker = null;
        for (const {
            reject: je
          }
          of this.waiting.values()) je(ee);
        this.waiting.clear()
      }
    }
  },
  43873: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me
    });
    var le = je(43877);

    function Me(ee) {
      const Qe = (new TextEncoder).encode(ee);
      return {
        bytes: (0, le.c)(Qe),
        inflatedBytes: Qe.byteLength
      }
    }
  },
  43900: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    const le = 20;
    let Me = Date.now() - performance.now();

    function ae() {
      const ee = performance.now(),
        Qe = Date.now();
      return Math.abs(Qe - (ee + Me)) > le && (Me = Qe - ee), ee + Me
    }
  },
  43907: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re
    });
    var le = je(43911),
      Me = je(43913),
      ae = je(1426);

    function Re() {
      return {
        segmentUploadUrl: `${ae.clientSideServerUrls.indexUrl}${le.m}`,
        manifestUrl: `${ae.clientSideServerUrls.indexUrl}${le.i}`,
        timeline: {
          url: `${ae.clientSideServerUrls.indexUrl}${Me.l}`,
          maxEvents: Me.c,
          maxBodyBytes: Me.b
        }
      }
    }
  },
  43917: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      i: () => Re,
      k: () => ae
    });
    var le = je(2027);
    const Me = 32768;

    function ae(ee) {
      return (new TextEncoder).encode(ee).byteLength
    }
    const Re = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ee, Qe, je, Me, ae) {
        if (this.inFlightBytes + je > 49152) return await fetch(ee, Qe);
        this.inFlightBytes += je, this.countLabel(Me, 1), null === ae || void 0 === ae || ae(!0);
        const Re = () => {
          this.inFlightBytes -= je, this.countLabel(Me, -1)
        };
        let ne;
        try {
          ne = await fetch(ee, {
            ...Qe,
            keepalive: !0
          })
        } catch (re) {
          var Ye;
          if (Re(), null !== (Ye = Qe.signal) && void 0 !== Ye && Ye.aborted || (0, le.d)()) throw re;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", re), null === ae || void 0 === ae || ae(!1), await fetch(ee, Qe)
        }
        return Re(), ne
      }
      isInFlight(ee) {
        var Qe;
        return (null !== (Qe = this.inFlightLabels.get(ee)) && void 0 !== Qe ? Qe : 0) > 0
      }
      sendBeacon(ee, Qe) {
        const je = ae(Qe);
        return !(this.inFlightBytes + je > 57344) && this.beaconSent(navigator.sendBeacon(ee, new Blob([Qe], {
          type: "text/plain"
        })), je)
      }
      sendUploadBeacon(ee, Qe, je) {
        return !(this.inFlightBytes + je > 40960) && this.beaconSent(navigator.sendBeacon(ee, Qe), je)
      }
      countLabel(ee, Qe) {
        var je;
        void 0 !== ee && this.inFlightLabels.set(ee, (null !== (je = this.inFlightLabels.get(ee)) && void 0 !== je ? je : 0) + Qe)
      }
      beaconSent(ee, Qe) {
        return ee && (this.inFlightBytes += Qe, setTimeout((() => {
          this.inFlightBytes -= Qe
        }), 1e4)), ee
      }
    }
  },
  43923: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le = je(43917),
      Me = je(1441);
    const ae = 6e4;
    async function Re(ee, Qe) {
      const je = JSON.stringify(Qe);
      try {
        const Qe = await le.i.fetch(ee, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: je,
          signal: (0, Me.A)(ae)
        }, (0, le.k)(je));
        return await async function(ee) {
          if (!ee.ok) return 413 === ee.status ? "refused" : "retryLater";
          const Qe = await ee.json();
          return "rejected" in Qe ? (console.warn(`Session replay manifest refused: ${Qe.reason}`), Qe.retryable ? "retryLater" : "refused") : "uploaded"
        }(Qe)
      } catch (Re) {
        return console.warn("Session replay manifest upload failed.", Re), "retryLater"
      }
    }
  },
  43927: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      f: () => Ye
    });
    var le = je(43917);
    const Me = 16384,
      ae = 100,
      Re = (0, le.k)(',"domSegments":[]');

    function ne(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me;
      const {
        domSegments: ne,
        ...Ye
      } = ee.manifest, re = () => ({
        ...ee,
        manifest: {
          ...Ye,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), oe = (0, le.k)(JSON.stringify(re())), Ke = [];
      let ie = {
          request: re(),
          items: []
        },
        Ae = oe;
      const we = (ee, Qe) => {
          var je;
          return "domSegments" === Qe ? null !== (je = ee.manifest.domSegments) && void 0 !== je ? je : [] : "creatorGrants" === Qe ? ee.creatorGrants : ee.manifest[Qe]
        },
        fe = (ee, Qe, je) => je + (ee.length > 0 ? 1 : "domSegments" === Qe.list ? Re : 0);
      for (const Me of Qe) {
        const ee = (0, le.k)(JSON.stringify(Me.value));
        let Qe = we(ie.request, Me.list);
        ie.items.length > 0 && (Ae + fe(Qe, Me, ee) > je || Qe.length >= ae) && (Ke.push(ie), ie = {
          request: re(),
          items: []
        }, Ae = oe, Qe = we(ie.request, Me.list)), Ae += fe(Qe, Me, ee), "domSegments" === Me.list && (ie.request.manifest.domSegments = Qe), Qe.push(Me.value), ie.items.push(Me)
      }
      return Ke.push(ie), Ke
    }

    function Ye(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me;
      return ne(ee, function(ee) {
        var Qe;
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
        }))), ...(null !== (Qe = ee.manifest.domSegments) && void 0 !== Qe ? Qe : []).map((ee => ({
          list: "domSegments",
          value: ee
        })))]
      }(ee), Qe).map((ee => {
        let {
          request: Qe
        } = ee;
        return Qe
      }))
    }
  },
  43941: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le
    });
    class le extends Error {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ee), this.status = Qe, this.storageCode = je
      }
    }
  },
  43913: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me,
      c: () => ae,
      g: () => Re,
      j: () => ne,
      l: () => le
    });
    const le = "/index/replay/timeline",
      Me = 102400,
      ae = 100,
      Re = 64,
      ne = 32768
  },
  43911: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      e: () => Ye,
      i: () => Me,
      k: () => ae,
      m: () => le,
      p: () => Re
    });
    const le = "/index/replay/segment-upload-url",
      Me = "/index/replay/manifest";
    const ae = 65536;

    function Re(ee) {
      return {
        count: Math.ceil(ee.segmentDurationMs / ee.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * ee.bitrate / 8 * (ee.partDurationMs / 1e3)) + 32768
      }
    }
    const ne = 24576,
      Ye = (Math.ceil(ne / 3), 432e5)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);