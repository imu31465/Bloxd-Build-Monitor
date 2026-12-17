export const id = 336;
export const ids = [336];
export const modules = {
  42915: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => wU
    });
    var nU = eU(7448);
    const FU = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function OU(UU) {
      return new Promise(((jU, eU) => {
        UU.onsuccess = () => {
          jU(UU.result)
        }, UU.onerror = () => {
          eU(UU.error)
        }
      }))
    }

    function pU(UU) {
      return new Promise(((jU, eU) => {
        UU.oncomplete = () => {
          jU()
        }, UU.onerror = () => {
          eU(UU.error)
        }, UU.onabort = () => {
          var jU;
          eU(null !== (jU = UU.error) && void 0 !== jU ? jU : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function KU(UU) {
      return IDBKeyRange.bound([UU], [UU, []])
    }

    function TU(UU, jU) {
      return IDBKeyRange.bound([UU, jU], [UU, jU, []])
    }
    class wU {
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
      putRecording(UU) {
        this.write(["recordings"], (jU => {
          jU.objectStore("recordings").put(UU)
        }))
      }
      putVideoSequence(UU, jU, eU) {
        this.write(["recordings", "videoSequences"], (nU => {
          nU.objectStore("recordings").put(UU), nU.objectStore("videoSequences").put({
            recordingId: UU.recordingId,
            segmentId: jU,
            sequence: eU
          })
        }))
      }
      appendVideo(UU, jU) {
        this.write(["videoHeaders", "videoChunks"], (eU => {
          eU.objectStore("videoHeaders").put(UU);
          const nU = eU.objectStore("videoChunks");
          for (const UU of jU) nU.put(UU)
        }))
      }
      putVideoProgress(UU, jU) {
        this.write(["videoProgress", "videoChunks"], (eU => {
          if (eU.objectStore("videoProgress").put(UU), jU > 0) {
            const {
              recordingId: nU,
              segmentId: FU
            } = UU;
            eU.objectStore("videoChunks").delete(IDBKeyRange.bound([nU, FU, 0], [nU, FU, jU], !1, !0))
          }
        }))
      }
      removeVideoChunks(UU, jU) {
        this.write(["videoChunks"], (eU => {
          eU.objectStore("videoChunks").delete(TU(UU, jU))
        }))
      }
      removeVideo(UU, jU) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (eU => {
          eU.objectStore("videoHeaders").delete([UU, jU]), eU.objectStore("videoChunks").delete(TU(UU, jU)), eU.objectStore("videoSequences").delete([UU, jU]), eU.objectStore("videoProgress").delete([UU, jU])
        }))
      }
      putTelemetry(UU) {
        this.write(["telemetry"], (jU => {
          jU.objectStore("telemetry").put(UU)
        }))
      }
      removeTelemetry(UU, jU) {
        this.write(["telemetry"], (eU => {
          eU.objectStore("telemetry").delete([UU, jU])
        }))
      }
      putDom(UU) {
        this.write(["dom"], (jU => {
          jU.objectStore("dom").put(UU)
        }))
      }
      queueDom(UU, jU, eU) {
        this.write(["recordings", "dom", "domTail"], (nU => {
          nU.objectStore("recordings").put(UU), nU.objectStore("dom").put(jU), nU.objectStore("domTail").delete(TU(jU.recordingId, eU))
        }), (nU => {
          console.warn(`Session replay couldn't journal page recording chunk ${jU.sequence}; a closing tab may lose it.`, nU), this.write(["recordings", "domTail"], (nU => {
            nU.objectStore("recordings").put(UU), nU.objectStore("domTail").delete(TU(jU.recordingId, eU))
          }))
        }))
      }
      putDomTail(UU) {
        this.tailRecordings.add(UU.recordingId), this.write(["domTail"], (jU => {
          jU.objectStore("domTail").put(UU)
        }))
      }
      removeDomTail(UU, jU) {
        this.write(["domTail"], (eU => {
          eU.objectStore("domTail").delete(TU(UU, jU))
        }))
      }
      removeDom(UU, jU) {
        this.write(["dom"], (eU => {
          eU.objectStore("dom").delete([UU, jU])
        }))
      }
      putTimeline(UU) {
        this.write(["timeline"], (jU => {
          jU.objectStore("timeline").put(UU)
        }))
      }
      removeTimeline(UU, jU) {
        0 !== jU.length && this.write(["timeline"], (eU => {
          const nU = eU.objectStore("timeline");
          for (const FU of jU) nU.delete([UU, FU])
        }))
      }
      async listRecordings() {
        const UU = await this.open();
        return await OU(UU.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(UU) {
        const jU = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          eU = KU(UU.recordingId),
          nU = UU => OU(jU.objectStore(UU).getAll(eU)),
          [FU, pU, TU, wU, qU, uU, AU, lU] = await Promise.all([nU("videoHeaders"), nU("videoChunks"), nU("videoSequences"), nU("videoProgress"), nU("telemetry"), nU("dom"), nU("domTail"), nU("timeline")]);
        return {
          recording: UU,
          telemetry: qU,
          dom: uU,
          domTails: AU,
          timeline: lU,
          video: FU.map((UU => {
            var jU, eU, nU;
            return {
              header: UU,
              sequence: null !== (jU = null === (eU = TU.find((jU => jU.segmentId === UU.segmentId))) || void 0 === eU ? void 0 : eU.sequence) && void 0 !== jU ? jU : null,
              progress: null !== (nU = wU.find((jU => jU.segmentId === UU.segmentId))) && void 0 !== nU ? nU : null,
              chunks: pU.filter((jU => jU.segmentId === UU.segmentId))
            }
          }))
        }
      }
      async deleteRecording(UU) {
        const jU = (await this.open()).transaction([...FU], "readwrite");
        jU.objectStore("recordings").delete(UU);
        for (const eU of FU.slice(1)) jU.objectStore(eU).delete(KU(UU));
        await pU(jU)
      }
      async forgetSent(UU, jU) {
        const eU = (await this.open()).transaction([...FU], "readwrite"),
          {
            recordingId: nU
          } = UU;
        eU.objectStore("recordings").put(UU);
        for (const FU of jU.videoSegmentIds) eU.objectStore("videoHeaders").delete([nU, FU]), eU.objectStore("videoChunks").delete(TU(nU, FU)), eU.objectStore("videoSequences").delete([nU, FU]), eU.objectStore("videoProgress").delete([nU, FU]);
        for (const FU of jU.telemetrySequences) eU.objectStore("telemetry").delete([nU, FU]);
        for (const FU of jU.domSequences) eU.objectStore("dom").delete([nU, FU]);
        for (const FU of jU.domTailChunks) eU.objectStore("domTail").delete(TU(nU, FU));
        for (const FU of jU.timelineUuids) eU.objectStore("timeline").delete([nU, FU]);
        await pU(eU)
      }
      write(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU => {
          this.fail(UU)
        };
        if (this.failed) return;
        const nU = nU => {
          try {
            var FU;
            const OU = nU.transaction(UU, "readwrite");
            jU(OU), null === (FU = OU.commit) || void 0 === FU || FU.call(OU), pU(OU).catch(eU)
          } catch (OU) {
            eU(OU)
          }
        };
        null === this.db ? this.open().then(nU, (UU => {
          this.fail(UU)
        })) : nU(this.db)
      }
      fail(UU) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", UU), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const UU = UU => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", UU)
        };
        try {
          const jU = this.db.transaction(["domTail"], "readwrite");
          for (const UU of this.tailRecordings) jU.objectStore("domTail").delete(KU(UU));
          pU(jU).catch(UU)
        } catch (jU) {
          UU(jU)
        }
      }
      open() {
        return this.opening ??= new Promise(((UU, jU) => {
          const eU = indexedDB.open(nU.k, 5);
          eU.onupgradeneeded = UU => {
            const jU = eU.result;
            UU.oldVersion < 1 && (jU.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), jU.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), jU.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), jU.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), jU.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), UU.oldVersion < 2 && jU.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), UU.oldVersion < 3 && jU.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), UU.oldVersion < 4 && jU.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), jU.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let FU = !1;
          eU.onblocked = () => {
            FU = !0, jU(new Error("An older tab holds the upload journal at an earlier version"))
          }, eU.onsuccess = () => {
            FU ? eU.result.close() : (this.db = eU.result, this.db.onversionchange = () => {
              var UU;
              this.dropTails(), null === (UU = this.db) || void 0 === UU || UU.close(), this.db = null, this.opening = null
            }, UU(eU.result))
          }, eU.onerror = () => {
            jU(eU.error)
          }
        })), this.opening
      }
    }
  },
  42872: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU,
      g: () => OU,
      k: () => KU
    });
    var nU = eU(42860);
    const FU = new TextEncoder;

    function OU(UU, jU) {
      return new Blob([FU.encode(`${JSON.stringify(UU)}\n`), jU], {
        type: "text/plain"
      })
    }
    class pU {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = UU, this.relay = jU, this.nowMs = eU, this.refused = !1, this.skipUntilMs = 0
      }
      async send(UU, jU, eU, FU, pU) {
        if (this.goesDirect(jU, eU)) return null;
        const KU = OU({
            token: this.token,
            contentType: eU,
            target: UU
          }, jU),
          TU = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: KU,
            signal: FU
          };
        let wU;
        try {
          const UU = jU.byteLength <= nU.b ? await nU.e.fetch(this.relay.url, TU, KU.size, eU) : await fetch(this.relay.url, TU);
          if (!UU.ok) throw new Error(`HTTP ${UU.status}`);
          if (wU = await UU.json(), "refused" !== wU.outcome && ("forwarded" !== wU.outcome || !Number.isInteger(wU.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(wU)}`)
        } catch (qU) {
          if (!0 === (null === pU || void 0 === pU ? void 0 : pU.aborted)) throw qU;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", qU), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === wU.outcome ? (console.info(`Session replay's part joiner refused to relay (${wU.reason}); uploading straight to storage.`), this.refused = !0, null) : wU.status
      }
      beacon(UU, jU, eU, nU) {
        if (this.goesDirect(jU, eU)) return null;
        const FU = OU({
          token: this.token,
          contentType: eU,
          target: UU
        }, jU);
        return nU.sendUploadBeacon(this.relay.url, FU, FU.size)
      }
      goesDirect(UU, jU) {
        return this.refused || this.nowMs() < this.skipUntilMs || UU.byteLength > this.relay.maxBytes || "video/mp4" === jU
      }
    }

    function KU(UU) {
      return void 0 === (null === UU || void 0 === UU ? void 0 : UU.relay) ? null : new pU(UU.token, UU.relay)
    }
    class TU {
      constructor() {
        this.relays = new Map
      }
      for (UU) {
        let jU = this.relays.get(UU.recordingId);
        return void 0 === jU && (jU = KU(UU.partJoiner), this.relays.set(UU.recordingId, jU)), jU
      }
    }
  },
  42883: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => JU,
      g: () => lU,
      i: () => TU
    });
    var nU = eU(42860),
      FU = eU(1560),
      OU = eU(42874);
    const pU = 1024;

    function KU(UU) {
      return 6e4 + Math.ceil(UU / 16384 * 1e3)
    }

    function TU(UU, jU, eU) {
      const FU = new FormData;
      let OU = jU.byteLength + pU;
      for (const [pU, KU] of Object.entries(UU.fields)) FU.append(pU, KU), OU += (0, nU.h)(pU) + (0, nU.h)(KU);
      return FU.append("file", new Blob([jU], {
        type: eU
      })), {
        form: FU,
        byteLength: OU
      }
    }

    function wU(UU, jU, eU) {
      return new OU.e(`Segment ${UU} failed with ${jU}${null===eU?"":` (${eU})`}`, jU, eU)
    }

    function qU(UU) {
      if (UU < 200 || UU > 299) throw wU("POST", UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function uU(UU, jU) {
      if ((UU < 200 || UU > 299) && (!jU || 412 !== UU)) throw wU("PUT", UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function AU(UU) {
      var jU, eU;
      if (UU.ok) return null;
      let nU;
      try {
        nU = await UU.text()
      } catch (FU) {
        return console.warn("Session replay couldn't read storage's error answer", FU), null
      }
      return null !== (jU = null === (eU = /<Code>([^<]+)<\/Code>/.exec(nU)) || void 0 === eU ? void 0 : eU[1]) && void 0 !== jU ? jU : null
    }
    class lU {
      constructor(UU) {
        var jU;
        let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = UU, this.deadline = void 0, this.relay = void 0, this.deadline = eU.deadline, this.relay = null !== (jU = eU.relay) && void 0 !== jU ? jU : null
      }
      requestPutUrl(UU) {
        return this.presign(UU)
      }
      requestPostTargets(UU) {
        return this.presign(UU)
      }
      async presign(UU) {
        const jU = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(UU),
          signal: this.signal(6e4)
        });
        if (!jU.ok) throw new OU.e(`Segment presign failed with ${jU.status}`, jU.status);
        return await jU.json()
      }
      async put(UU, jU, eU, FU) {
        const OU = await this.sendThroughRelay({
          method: "PUT",
          url: UU,
          ifNoneMatch: FU
        }, jU, eU);
        if (null !== OU) return void uU(OU, FU);
        const pU = {
            method: "PUT",
            headers: {
              "Content-Type": eU,
              ...FU ? {
                "If-None-Match": "*"
              } : {}
            },
            body: jU,
            signal: this.signal(KU(jU.byteLength))
          },
          TU = jU.byteLength <= nU.b ? await nU.e.fetch(UU, pU, jU.byteLength, eU) : await fetch(UU, pU);
        uU(TU.status, FU, await AU(TU))
      }
      async post(UU, jU, eU) {
        const FU = await this.sendThroughRelay({
          method: "POST",
          url: UU.url,
          fields: UU.fields
        }, jU, eU);
        if (null !== FU) return void qU(FU);
        const {
          form: OU,
          byteLength: pU
        } = TU(UU, jU, eU), wU = {
          method: "POST",
          body: OU,
          signal: this.signal(KU(pU))
        }, uU = pU <= nU.b ? await nU.e.fetch(UU.url, wU, pU, eU) : await fetch(UU.url, wU);
        qU(uU.status, await AU(uU))
      }
      async sendThroughRelay(UU, jU, eU) {
        return null === this.relay ? null : await this.relay.send(UU, jU, eU, this.signal(KU(jU.byteLength)), this.deadline)
      }
      signal(UU) {
        const jU = (0, FU.x)(UU);
        return void 0 === this.deadline ? jU : (0, FU.p)([this.deadline, jU])
      }
    }
    class JU {
      async requestPutUrl(UU) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(UU) {
        return {
          targets: Array.from({
            length: UU.parts.count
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
  42832: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU
    });
    var nU = eU(41584),
      FU = eU.n(nU);

    function OU() {
      return FU()('(()=>{var UU={8:(UU,jU,eU)=>{function nU(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function FU(UU){return UU instanceof Uint8Array&&(!nU()||!Buffer.isBuffer(UU))}function OU(UU){return UU instanceof ArrayBuffer}function pU(UU){return!!nU()&&Buffer.isBuffer(UU)}var KU=eU(10).d,TU=eU(12).b,wU="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";jU.d=function(UU){if(!FU(UU)&&!OU(UU)&&!pU(UU))throw new TypeError(wU);var jU=!1,eU=!1;FU(UU)?jU=!0:OU(UU)&&(eU=!0,UU=new Uint8Array(UU));var nU,KU,qU,uU=new TU(UU),AU=uU.maxCompressedLength();if(jU?(nU=new Uint8Array(AU),qU=uU.compressToBuffer(nU)):eU?(nU=new ArrayBuffer(AU),KU=new Uint8Array(nU),qU=uU.compressToBuffer(KU)):(nU=Buffer.alloc(AU),qU=uU.compressToBuffer(nU)),!nU.slice){var lU=new Uint8Array(Array.prototype.slice.call(nU,0,qU));if(jU)return lU;if(eU)return lU.buffer;throw new Error("Not implemented")}return nU.slice(0,qU)}},12:(UU,jU)=>{var eU=new Array(15);function nU(UU,jU){return 506832829*UU>>>jU}function FU(UU,jU){return UU[jU]+(UU[jU+1]<<8)+(UU[jU+2]<<16)+(UU[jU+3]<<24)}function OU(UU,jU,eU){return UU[jU]===UU[eU]&&UU[jU+1]===UU[eU+1]&&UU[jU+2]===UU[eU+2]&&UU[jU+3]===UU[eU+3]}function pU(UU,jU,eU,nU,FU){return eU<=60?(nU[FU]=eU-1<<2,FU+=1):eU<256?(nU[FU]=240,nU[FU+1]=eU-1,FU+=2):(nU[FU]=244,nU[FU+1]=eU-1&255,nU[FU+2]=eU-1>>>8,FU+=3),function(UU,jU,eU,nU,FU){var OU;for(OU=0;OU<FU;OU++)eU[nU+OU]=UU[jU+OU]}(UU,jU,nU,FU,eU),FU+eU}function KU(UU,jU,eU,nU){return nU<12&&eU<2048?(UU[jU]=1+(nU-4<<2)+(eU>>>8<<5),UU[jU+1]=255&eU,jU+2):(UU[jU]=2+(nU-1<<2),UU[jU+1]=255&eU,UU[jU+2]=eU>>>8,jU+3)}function TU(UU,jU,eU,nU){for(;nU>=68;)jU=KU(UU,jU,eU,64),nU-=64;return nU>64&&(jU=KU(UU,jU,eU,60),nU-=60),KU(UU,jU,eU,nU)}function wU(UU,jU,KU,wU,qU){for(var uU=1;1<<uU<=KU&&uU<=14;)uU+=1;var AU=32-(uU-=1);"undefined"===typeof eU[uU]&&(eU[uU]=new Uint16Array(1<<uU));var lU,JU=eU[uU];for(lU=0;lU<JU.length;lU++)JU[lU]=0;var WU,aU,zU,fU,tU,HU,DU,RU,LU,SU,cU=jU+KU,NU=jU,XU=jU,oU=!0;if(KU>=15)for(WU=cU-15,zU=nU(FU(UU,jU+=1),AU);oU;){HU=32,fU=jU;do{if(aU=zU,DU=HU>>>5,HU+=1,fU=(jU=fU)+DU,jU>WU){oU=!1;break}zU=nU(FU(UU,fU),AU),tU=NU+JU[aU],JU[aU]=jU-NU}while(!OU(UU,jU,tU));if(!oU)break;qU=pU(UU,XU,jU-XU,wU,qU);do{for(RU=jU,LU=4;jU+LU<cU&&UU[jU+LU]===UU[tU+LU];)LU+=1;if(jU+=LU,qU=TU(wU,qU,RU-tU,LU),XU=jU,jU>=WU){oU=!1;break}JU[nU(FU(UU,jU-1),AU)]=jU-1-NU,tU=NU+JU[SU=nU(FU(UU,jU),AU)],JU[SU]=jU-NU}while(OU(UU,jU,tU));if(!oU)break;zU=nU(FU(UU,jU+=1),AU)}return XU<cU&&(qU=pU(UU,XU,cU-XU,wU,qU)),qU}function qU(UU){this.array=UU}qU.prototype.maxCompressedLength=function(){var UU=this.array.length;return 32+UU+Math.floor(UU/6)},qU.prototype.compressToBuffer=function(UU){var jU,eU=this.array,nU=eU.length,FU=0,OU=0;for(OU=function(UU,jU,eU){do{jU[eU]=127&UU,(UU>>>=7)>0&&(jU[eU]+=128),eU+=1}while(UU>0);return eU}(nU,UU,OU);FU<nU;)OU=wU(eU,FU,jU=Math.min(nU-FU,65536),UU,OU),FU+=jU;return OU},jU.b=qU},10:(UU,jU)=>{var eU=[0,255,65535,16777215,4294967295];function nU(UU,jU,eU,nU,FU){var OU;for(OU=0;OU<FU;OU++)eU[nU+OU]=UU[jU+OU]}function FU(UU,jU,eU,nU){var FU;for(FU=0;FU<nU;FU++)UU[jU+FU]=UU[jU-eU+FU]}function OU(UU){this.array=UU,this.pos=0}OU.prototype.readUncompressedLength=function(){for(var UU,jU,eU=0,nU=0;nU<32&&this.pos<this.array.length;){if(UU=this.array[this.pos],this.pos+=1,(jU=127&UU)<<nU>>>nU!==jU)return-1;if(eU|=jU<<nU,UU<128)return eU;nU+=7}return-1},OU.prototype.uncompressToBuffer=function(UU){for(var jU,OU,pU,KU,TU=this.array,wU=TU.length,qU=this.pos,uU=0;qU<TU.length;)if(jU=TU[qU],qU+=1,0===(3&jU)){if((OU=1+(jU>>>2))>60){if(qU+3>=wU)return!1;pU=OU-60,OU=1+((OU=TU[qU]+(TU[qU+1]<<8)+(TU[qU+2]<<16)+(TU[qU+3]<<24))&eU[pU]),qU+=pU}if(qU+OU>wU)return!1;nU(TU,qU,UU,uU,OU),qU+=OU,uU+=OU}else{switch(3&jU){case 1:OU=4+(jU>>>2&7),KU=TU[qU]+(jU>>>5<<8),qU+=1;break;case 2:if(qU+1>=wU)return!1;OU=1+(jU>>>2),KU=TU[qU]+(TU[qU+1]<<8),qU+=2;break;case 3:if(qU+3>=wU)return!1;OU=1+(jU>>>2),KU=TU[qU]+(TU[qU+1]<<8)+(TU[qU+2]<<16)+(TU[qU+3]<<24),qU+=4}if(0===KU||KU>uU)return!1;FU(UU,uU,KU,OU),uU+=OU}return!0},jU.d=OU}},jU={};var eU=function eU(nU){var FU=jU[nU];if(void 0!==FU)return FU.exports;var OU=jU[nU]={exports:{}};return UU[nU](OU,OU.exports,eU),OU.exports}(8);function nU(UU){const jU=(new TextEncoder).encode(UU);return{bytes:(0,eU.d)(jU),inflatedBytes:jU.byteLength}}const FU=self;self.onmessage=UU=>{const{id:jU,text:eU}=UU.data,OU={id:jU,...nU(eU)};FU.postMessage(OU,[OU.bytes.buffer])}})();', "Worker", void 0, eU.p + "replayDomChunk.worker.6e8783b3.worker.js")
    }
    class pU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = UU, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(UU) {
        return new Promise(((jU, eU) => {
          var nU;
          const FU = null !== (nU = this.worker) && void 0 !== nU ? nU : this.start();
          if (null === FU) return void eU(this.failure);
          const OU = this.nextId++;
          this.waiting.set(OU, {
            resolve: jU,
            reject: eU
          });
          const pU = {
            id: OU,
            text: UU
          };
          FU.postMessage(pU), this.watchdog ??= this.startWatchdog()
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
          this.worker = new OU
        } catch (UU) {
          return this.broke(`didn't start: ${String(UU)}`), null
        }
        return this.worker.onmessage = UU => {
          const {
            id: jU,
            bytes: eU,
            inflatedBytes: nU
          } = UU.data, FU = this.waiting.get(jU);
          this.waiting.delete(jU), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === FU || void 0 === FU || FU.resolve({
            bytes: eU,
            inflatedBytes: nU
          })
        }, this.worker.onerror = UU => {
          this.broke(UU.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const UU = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - UU > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(UU) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${UU}`), this.fail(new Error(`page recording worker failed: ${UU}`))
      }
      fail(UU) {
        var jU;
        this.failure ??= UU, this.stopWatchdog(), null === (jU = this.worker) || void 0 === jU || jU.terminate(), this.worker = null;
        for (const {
            reject: eU
          }
          of this.waiting.values()) eU(UU);
        this.waiting.clear()
      }
    }
  },
  42816: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(42818);

    function FU(UU) {
      const jU = (new TextEncoder).encode(UU);
      return {
        bytes: (0, nU.c)(jU),
        inflatedBytes: jU.byteLength
      }
    }
  },
  42839: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU
    });
    const nU = 20;
    let FU = Date.now() - performance.now();

    function OU() {
      const UU = performance.now(),
        jU = Date.now();
      return Math.abs(jU - (UU + FU)) > nU && (FU = jU - UU), UU + FU
    }
  },
  42843: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU
    });
    var nU = eU(42848),
      FU = eU(42856),
      OU = eU(1538);

    function pU() {
      return {
        segmentUploadUrl: `${OU.clientSideServerUrls.indexUrl}${nU.n}`,
        manifestUrl: `${OU.clientSideServerUrls.indexUrl}${nU.i}`,
        timeline: {
          url: `${OU.clientSideServerUrls.indexUrl}${FU.m}`,
          maxEvents: FU.e,
          maxBodyBytes: FU.d
        }
      }
    }
  },
  42860: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU,
      e: () => pU,
      h: () => OU
    });
    var nU = eU(2305);
    const FU = 32768;

    function OU(UU) {
      return (new TextEncoder).encode(UU).byteLength
    }
    const pU = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(UU, jU, eU, FU, OU) {
        if (this.inFlightBytes + eU > 49152) return await fetch(UU, jU);
        this.inFlightBytes += eU, this.countLabel(FU, 1), null === OU || void 0 === OU || OU(!0);
        const pU = () => {
          this.inFlightBytes -= eU, this.countLabel(FU, -1)
        };
        let KU;
        try {
          KU = await fetch(UU, {
            ...jU,
            keepalive: !0
          })
        } catch (wU) {
          var TU;
          if (pU(), null !== (TU = jU.signal) && void 0 !== TU && TU.aborted || (0, nU.b)()) throw wU;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", wU), null === OU || void 0 === OU || OU(!1), await fetch(UU, jU)
        }
        return pU(), KU
      }
      isInFlight(UU) {
        var jU;
        return (null !== (jU = this.inFlightLabels.get(UU)) && void 0 !== jU ? jU : 0) > 0
      }
      sendBeacon(UU, jU) {
        const eU = OU(jU);
        return !(this.inFlightBytes + eU > 57344) && this.beaconSent(navigator.sendBeacon(UU, new Blob([jU], {
          type: "text/plain"
        })), eU)
      }
      sendUploadBeacon(UU, jU, eU) {
        return !(this.inFlightBytes + eU > 40960) && this.beaconSent(navigator.sendBeacon(UU, jU), eU)
      }
      countLabel(UU, jU) {
        var eU;
        void 0 !== UU && this.inFlightLabels.set(UU, (null !== (eU = this.inFlightLabels.get(UU)) && void 0 !== eU ? eU : 0) + jU)
      }
      beaconSent(UU, jU) {
        return UU && (this.inFlightBytes += jU, setTimeout((() => {
          this.inFlightBytes -= jU
        }), 1e4)), UU
      }
    }
  },
  42862: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(42860),
      FU = eU(1560);
    const OU = 6e4;
    async function pU(UU, jU) {
      const eU = JSON.stringify(jU);
      try {
        const jU = await nU.e.fetch(UU, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: eU,
          signal: (0, FU.x)(OU)
        }, (0, nU.h)(eU));
        return await async function(UU) {
          if (!UU.ok) return 413 === UU.status ? "refused" : "retryLater";
          const jU = await UU.json();
          return "rejected" in jU ? (console.warn(`Session replay manifest refused: ${jU.reason}`), jU.retryable ? "retryLater" : "refused") : "uploaded"
        }(jU)
      } catch (pU) {
        return console.warn("Session replay manifest upload failed.", pU), "retryLater"
      }
    }
  },
  42865: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      e: () => TU
    });
    var nU = eU(42860);
    const FU = 16384,
      OU = 100,
      pU = (0, nU.h)(',"domSegments":[]');

    function KU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FU;
      const {
        domSegments: KU,
        ...TU
      } = UU.manifest, wU = () => ({
        ...UU,
        manifest: {
          ...TU,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), qU = (0, nU.h)(JSON.stringify(wU())), uU = [];
      let AU = {
          request: wU(),
          items: []
        },
        lU = qU;
      const JU = (UU, jU) => {
          var eU;
          return "domSegments" === jU ? null !== (eU = UU.manifest.domSegments) && void 0 !== eU ? eU : [] : "creatorGrants" === jU ? UU.creatorGrants : UU.manifest[jU]
        },
        WU = (UU, jU, eU) => eU + (UU.length > 0 ? 1 : "domSegments" === jU.list ? pU : 0);
      for (const FU of jU) {
        const UU = (0, nU.h)(JSON.stringify(FU.value));
        let jU = JU(AU.request, FU.list);
        AU.items.length > 0 && (lU + WU(jU, FU, UU) > eU || jU.length >= OU) && (uU.push(AU), AU = {
          request: wU(),
          items: []
        }, lU = qU, jU = JU(AU.request, FU.list)), lU += WU(jU, FU, UU), "domSegments" === FU.list && (AU.request.manifest.domSegments = jU), jU.push(FU.value), AU.items.push(FU)
      }
      return uU.push(AU), uU
    }

    function TU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FU;
      return KU(UU, function(UU) {
        var jU;
        return [...UU.creatorGrants.map((UU => ({
          list: "creatorGrants",
          value: UU
        }))), ...UU.manifest.games.map((UU => ({
          list: "games",
          value: UU
        }))), ...UU.manifest.videoSegments.map((UU => ({
          list: "videoSegments",
          value: UU
        }))), ...UU.manifest.telemetrySegments.map((UU => ({
          list: "telemetrySegments",
          value: UU
        }))), ...(null !== (jU = UU.manifest.domSegments) && void 0 !== jU ? jU : []).map((UU => ({
          list: "domSegments",
          value: UU
        })))]
      }(UU), jU).map((UU => {
        let {
          request: jU
        } = UU;
        return jU
      }))
    }
  },
  42874: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU
    });
    class nU extends Error {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(UU), this.status = jU, this.storageCode = eU
      }
    }
  },
  42856: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU,
      e: () => OU,
      i: () => pU,
      k: () => KU,
      m: () => nU
    });
    const nU = "/index/replay/timeline",
      FU = 102400,
      OU = 100,
      pU = 64,
      KU = 32768
  },
  42848: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      e: () => TU,
      i: () => FU,
      k: () => OU,
      n: () => nU,
      r: () => pU
    });
    const nU = "/index/replay/segment-upload-url",
      FU = "/index/replay/manifest";
    const OU = 65536;

    function pU(UU) {
      return {
        count: Math.ceil(UU.segmentDurationMs / UU.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * UU.bitrate / 8 * (UU.partDurationMs / 1e3)) + 32768
      }
    }
    const KU = 24576,
      TU = (Math.ceil(KU / 3), 432e5)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);