export const id = 283;
export const ids = [283];
export const modules = {
  41485: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => FJ
    });
    var eJ = cJ(5521);
    const sJ = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];

    function nJ(JJ) {
      return new Promise(((ZJ, cJ) => {
        JJ.onsuccess = () => {
          ZJ(JJ.result)
        }, JJ.onerror = () => {
          cJ(JJ.error)
        }
      }))
    }

    function WJ(JJ) {
      return new Promise(((ZJ, cJ) => {
        JJ.oncomplete = () => {
          ZJ()
        }, JJ.onerror = () => {
          cJ(JJ.error)
        }, JJ.onabort = () => {
          var ZJ;
          cJ(null !== (ZJ = JJ.error) && void 0 !== ZJ ? ZJ : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function PJ(JJ) {
      return IDBKeyRange.bound([JJ], [JJ, []])
    }

    function xJ(JJ, ZJ) {
      return IDBKeyRange.bound([JJ, ZJ], [JJ, ZJ, []])
    }
    class FJ {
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
      putRecording(JJ) {
        this.write(["recordings"], (ZJ => {
          ZJ.objectStore("recordings").put(JJ)
        }))
      }
      putVideoSequence(JJ, ZJ, cJ) {
        this.write(["recordings", "videoSequences"], (eJ => {
          eJ.objectStore("recordings").put(JJ), eJ.objectStore("videoSequences").put({
            recordingId: JJ.recordingId,
            segmentId: ZJ,
            sequence: cJ
          })
        }))
      }
      appendVideo(JJ, ZJ) {
        this.write(["videoHeaders", "videoChunks"], (cJ => {
          cJ.objectStore("videoHeaders").put(JJ);
          const eJ = cJ.objectStore("videoChunks");
          for (const JJ of ZJ) eJ.put(JJ)
        }))
      }
      putVideoProgress(JJ, ZJ) {
        this.write(["videoProgress", "videoChunks"], (cJ => {
          if (cJ.objectStore("videoProgress").put(JJ), ZJ > 0) {
            const {
              recordingId: eJ,
              segmentId: sJ
            } = JJ;
            cJ.objectStore("videoChunks").delete(IDBKeyRange.bound([eJ, sJ, 0], [eJ, sJ, ZJ], !1, !0))
          }
        }))
      }
      removeVideoChunks(JJ, ZJ) {
        this.write(["videoChunks"], (cJ => {
          cJ.objectStore("videoChunks").delete(xJ(JJ, ZJ))
        }))
      }
      removeVideo(JJ, ZJ) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (cJ => {
          cJ.objectStore("videoHeaders").delete([JJ, ZJ]), cJ.objectStore("videoChunks").delete(xJ(JJ, ZJ)), cJ.objectStore("videoSequences").delete([JJ, ZJ]), cJ.objectStore("videoProgress").delete([JJ, ZJ])
        }))
      }
      putTelemetry(JJ) {
        this.write(["telemetry"], (ZJ => {
          ZJ.objectStore("telemetry").put(JJ)
        }))
      }
      removeTelemetry(JJ, ZJ) {
        this.write(["telemetry"], (cJ => {
          cJ.objectStore("telemetry").delete([JJ, ZJ])
        }))
      }
      putDom(JJ) {
        this.write(["dom"], (ZJ => {
          ZJ.objectStore("dom").put(JJ)
        }))
      }
      queueDom(JJ, ZJ, cJ) {
        this.write(["recordings", "dom", "domTail"], (eJ => {
          eJ.objectStore("recordings").put(JJ), eJ.objectStore("dom").put(ZJ), eJ.objectStore("domTail").delete(xJ(ZJ.recordingId, cJ))
        }), (eJ => {
          console.warn(`Session replay couldn't journal page recording chunk ${ZJ.sequence}; a closing tab may lose it.`, eJ), this.write(["recordings", "domTail"], (eJ => {
            eJ.objectStore("recordings").put(JJ), eJ.objectStore("domTail").delete(xJ(ZJ.recordingId, cJ))
          }))
        }))
      }
      putDomTail(JJ) {
        this.tailRecordings.add(JJ.recordingId), this.write(["domTail"], (ZJ => {
          ZJ.objectStore("domTail").put(JJ)
        }))
      }
      removeDomTail(JJ, ZJ) {
        this.write(["domTail"], (cJ => {
          cJ.objectStore("domTail").delete(xJ(JJ, ZJ))
        }))
      }
      removeDom(JJ, ZJ) {
        this.write(["dom"], (cJ => {
          cJ.objectStore("dom").delete([JJ, ZJ])
        }))
      }
      async listRecordings() {
        const JJ = await this.open();
        return await nJ(JJ.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(JJ) {
        const ZJ = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
          cJ = PJ(JJ.recordingId),
          eJ = JJ => nJ(ZJ.objectStore(JJ).getAll(cJ)),
          [sJ, WJ, xJ, FJ, iJ, hJ, SJ] = await Promise.all([eJ("videoHeaders"), eJ("videoChunks"), eJ("videoSequences"), eJ("videoProgress"), eJ("telemetry"), eJ("dom"), eJ("domTail")]);
        return {
          recording: JJ,
          telemetry: iJ,
          dom: hJ,
          domTails: SJ,
          video: sJ.map((JJ => {
            var ZJ, cJ, eJ;
            return {
              header: JJ,
              sequence: null !== (ZJ = null === (cJ = xJ.find((ZJ => ZJ.segmentId === JJ.segmentId))) || void 0 === cJ ? void 0 : cJ.sequence) && void 0 !== ZJ ? ZJ : null,
              progress: null !== (eJ = FJ.find((ZJ => ZJ.segmentId === JJ.segmentId))) && void 0 !== eJ ? eJ : null,
              chunks: WJ.filter((ZJ => ZJ.segmentId === JJ.segmentId))
            }
          }))
        }
      }
      async deleteRecording(JJ) {
        const ZJ = (await this.open()).transaction([...sJ], "readwrite");
        ZJ.objectStore("recordings").delete(JJ);
        for (const cJ of sJ.slice(1)) ZJ.objectStore(cJ).delete(PJ(JJ));
        await WJ(ZJ)
      }
      async forgetSent(JJ, ZJ) {
        const cJ = (await this.open()).transaction([...sJ], "readwrite"),
          {
            recordingId: eJ
          } = JJ;
        cJ.objectStore("recordings").put(JJ);
        for (const sJ of ZJ.videoSegmentIds) cJ.objectStore("videoHeaders").delete([eJ, sJ]), cJ.objectStore("videoChunks").delete(xJ(eJ, sJ)), cJ.objectStore("videoSequences").delete([eJ, sJ]), cJ.objectStore("videoProgress").delete([eJ, sJ]);
        for (const sJ of ZJ.telemetrySequences) cJ.objectStore("telemetry").delete([eJ, sJ]);
        for (const sJ of ZJ.domSequences) cJ.objectStore("dom").delete([eJ, sJ]);
        for (const sJ of ZJ.domTailChunks) cJ.objectStore("domTail").delete(xJ(eJ, sJ));
        await WJ(cJ)
      }
      write(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JJ => {
          this.fail(JJ)
        };
        if (this.failed) return;
        const eJ = eJ => {
          try {
            var sJ;
            const nJ = eJ.transaction(JJ, "readwrite");
            ZJ(nJ), null === (sJ = nJ.commit) || void 0 === sJ || sJ.call(nJ), WJ(nJ).catch(cJ)
          } catch (nJ) {
            cJ(nJ)
          }
        };
        null === this.db ? this.open().then(eJ, (JJ => {
          this.fail(JJ)
        })) : eJ(this.db)
      }
      fail(JJ) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", JJ), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const JJ = JJ => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", JJ)
        };
        try {
          const ZJ = this.db.transaction(["domTail"], "readwrite");
          for (const JJ of this.tailRecordings) ZJ.objectStore("domTail").delete(PJ(JJ));
          WJ(ZJ).catch(JJ)
        } catch (ZJ) {
          JJ(ZJ)
        }
      }
      open() {
        return this.opening ??= new Promise(((JJ, ZJ) => {
          const cJ = indexedDB.open(eJ.m, 4);
          cJ.onupgradeneeded = JJ => {
            const ZJ = cJ.result;
            JJ.oldVersion < 1 && (ZJ.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), ZJ.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), ZJ.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), ZJ.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), ZJ.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), JJ.oldVersion < 2 && ZJ.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), JJ.oldVersion < 3 && ZJ.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), ZJ.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            })
          };
          let sJ = !1;
          cJ.onblocked = () => {
            sJ = !0, ZJ(new Error("An older tab holds the upload journal at an earlier version"))
          }, cJ.onsuccess = () => {
            sJ ? cJ.result.close() : (this.db = cJ.result, this.db.onversionchange = () => {
              var JJ;
              this.dropTails(), null === (JJ = this.db) || void 0 === JJ || JJ.close(), this.db = null, this.opening = null
            }, JJ(cJ.result))
          }, cJ.onerror = () => {
            ZJ(cJ.error)
          }
        })), this.opening
      }
    }
  },
  41435: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => xJ,
      e: () => nJ,
      i: () => PJ
    });
    var eJ = cJ(41428);
    const sJ = new TextEncoder;

    function nJ(JJ, ZJ) {
      return new Blob([sJ.encode(`${JSON.stringify(JJ)}\n`), ZJ], {
        type: "text/plain"
      })
    }
    class WJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = JJ, this.relay = ZJ, this.nowMs = cJ, this.refused = !1, this.skipUntilMs = 0
      }
      async send(JJ, ZJ, cJ, sJ, WJ) {
        if (this.goesDirect(ZJ, cJ)) return null;
        const PJ = nJ({
            token: this.token,
            contentType: cJ,
            target: JJ
          }, ZJ),
          xJ = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: PJ,
            signal: sJ
          };
        let FJ;
        try {
          const JJ = ZJ.byteLength <= eJ.b ? await eJ.c.fetch(this.relay.url, xJ, PJ.size, cJ) : await fetch(this.relay.url, xJ);
          if (!JJ.ok) throw new Error(`HTTP ${JJ.status}`);
          if (FJ = await JJ.json(), "refused" !== FJ.outcome && ("forwarded" !== FJ.outcome || !Number.isInteger(FJ.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(FJ)}`)
        } catch (iJ) {
          if (!0 === (null === WJ || void 0 === WJ ? void 0 : WJ.aborted)) throw iJ;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", iJ), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === FJ.outcome ? (console.info(`Session replay's part joiner refused to relay (${FJ.reason}); uploading straight to storage.`), this.refused = !0, null) : FJ.status
      }
      beacon(JJ, ZJ, cJ, eJ) {
        if (this.goesDirect(ZJ, cJ)) return null;
        const sJ = nJ({
          token: this.token,
          contentType: cJ,
          target: JJ
        }, ZJ);
        return eJ.sendUploadBeacon(this.relay.url, sJ, sJ.size)
      }
      goesDirect(JJ, ZJ) {
        return this.refused || this.nowMs() < this.skipUntilMs || JJ.byteLength > this.relay.maxBytes || "video/mp4" === ZJ
      }
    }

    function PJ(JJ) {
      return void 0 === (null === JJ || void 0 === JJ ? void 0 : JJ.relay) ? null : new WJ(JJ.token, JJ.relay)
    }
    class xJ {
      constructor() {
        this.relays = new Map
      }
      for (JJ) {
        let ZJ = this.relays.get(JJ.recordingId);
        return void 0 === ZJ && (ZJ = PJ(JJ.partJoiner), this.relays.set(JJ.recordingId, ZJ)), ZJ
      }
    }
  },
  41470: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => CJ,
      i: () => RJ,
      l: () => xJ
    });
    var eJ = cJ(41428),
      sJ = cJ(1229),
      nJ = cJ(41438);
    const WJ = 1024;

    function PJ(JJ) {
      return 6e4 + Math.ceil(JJ / 16384 * 1e3)
    }

    function xJ(JJ, ZJ, cJ) {
      const sJ = new FormData;
      let nJ = ZJ.byteLength + WJ;
      for (const [WJ, PJ] of Object.entries(JJ.fields)) sJ.append(WJ, PJ), nJ += (0, eJ.e)(WJ) + (0, eJ.e)(PJ);
      return sJ.append("file", new Blob([ZJ], {
        type: cJ
      })), {
        form: sJ,
        byteLength: nJ
      }
    }

    function FJ(JJ, ZJ, cJ) {
      return new nJ.e(`Segment ${JJ} failed with ${ZJ}${null===cJ?"":` (${cJ})`}`, ZJ, cJ)
    }

    function iJ(JJ) {
      if (JJ < 200 || JJ > 299) throw FJ("POST", JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function hJ(JJ, ZJ) {
      if ((JJ < 200 || JJ > 299) && (!ZJ || 412 !== JJ)) throw FJ("PUT", JJ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function SJ(JJ) {
      var ZJ, cJ;
      if (JJ.ok) return null;
      let eJ;
      try {
        eJ = await JJ.text()
      } catch (sJ) {
        return console.warn("Session replay couldn't read storage's error answer", sJ), null
      }
      return null !== (ZJ = null === (cJ = /<Code>([^<]+)<\/Code>/.exec(eJ)) || void 0 === cJ ? void 0 : cJ[1]) && void 0 !== ZJ ? ZJ : null
    }
    class RJ {
      constructor(JJ) {
        var ZJ;
        let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = JJ, this.deadline = void 0, this.relay = void 0, this.deadline = cJ.deadline, this.relay = null !== (ZJ = cJ.relay) && void 0 !== ZJ ? ZJ : null
      }
      requestPutUrl(JJ) {
        return this.presign(JJ)
      }
      requestPostTargets(JJ) {
        return this.presign(JJ)
      }
      async presign(JJ) {
        const ZJ = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(JJ),
          signal: this.signal(6e4)
        });
        if (!ZJ.ok) throw new nJ.e(`Segment presign failed with ${ZJ.status}`, ZJ.status);
        return await ZJ.json()
      }
      async put(JJ, ZJ, cJ, sJ) {
        const nJ = await this.sendThroughRelay({
          method: "PUT",
          url: JJ,
          ifNoneMatch: sJ
        }, ZJ, cJ);
        if (null !== nJ) return void hJ(nJ, sJ);
        const WJ = {
            method: "PUT",
            headers: {
              "Content-Type": cJ,
              ...sJ ? {
                "If-None-Match": "*"
              } : {}
            },
            body: ZJ,
            signal: this.signal(PJ(ZJ.byteLength))
          },
          xJ = ZJ.byteLength <= eJ.b ? await eJ.c.fetch(JJ, WJ, ZJ.byteLength, cJ) : await fetch(JJ, WJ);
        hJ(xJ.status, sJ, await SJ(xJ))
      }
      async post(JJ, ZJ, cJ) {
        const sJ = await this.sendThroughRelay({
          method: "POST",
          url: JJ.url,
          fields: JJ.fields
        }, ZJ, cJ);
        if (null !== sJ) return void iJ(sJ);
        const {
          form: nJ,
          byteLength: WJ
        } = xJ(JJ, ZJ, cJ), FJ = {
          method: "POST",
          body: nJ,
          signal: this.signal(PJ(WJ))
        }, hJ = WJ <= eJ.b ? await eJ.c.fetch(JJ.url, FJ, WJ, cJ) : await fetch(JJ.url, FJ);
        iJ(hJ.status, await SJ(hJ))
      }
      async sendThroughRelay(JJ, ZJ, cJ) {
        return null === this.relay ? null : await this.relay.send(JJ, ZJ, cJ, this.signal(PJ(ZJ.byteLength)), this.deadline)
      }
      signal(JJ) {
        const ZJ = (0, sJ.n)(JJ);
        return void 0 === this.deadline ? ZJ : (0, sJ.g)([this.deadline, ZJ])
      }
    }
    class CJ {
      async requestPutUrl(JJ) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(JJ) {
        return {
          targets: Array.from({
            length: JJ.parts.count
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
  41414: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    var eJ = cJ(37563),
      sJ = cJ.n(eJ);

    function nJ() {
      return sJ()('(()=>{var JJ={13:(JJ,ZJ,cJ)=>{function eJ(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function sJ(JJ){return JJ instanceof Uint8Array&&(!eJ()||!Buffer.isBuffer(JJ))}function nJ(JJ){return JJ instanceof ArrayBuffer}function WJ(JJ){return!!eJ()&&Buffer.isBuffer(JJ)}var PJ=cJ(16).e,xJ=cJ(20).b,FJ="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";ZJ.c=function(JJ){if(!sJ(JJ)&&!nJ(JJ)&&!WJ(JJ))throw new TypeError(FJ);var ZJ=!1,cJ=!1;sJ(JJ)?ZJ=!0:nJ(JJ)&&(cJ=!0,JJ=new Uint8Array(JJ));var eJ,PJ,iJ,hJ=new xJ(JJ),SJ=hJ.maxCompressedLength();if(ZJ?(eJ=new Uint8Array(SJ),iJ=hJ.compressToBuffer(eJ)):cJ?(eJ=new ArrayBuffer(SJ),PJ=new Uint8Array(eJ),iJ=hJ.compressToBuffer(PJ)):(eJ=Buffer.alloc(SJ),iJ=hJ.compressToBuffer(eJ)),!eJ.slice){var RJ=new Uint8Array(Array.prototype.slice.call(eJ,0,iJ));if(ZJ)return RJ;if(cJ)return RJ.buffer;throw new Error("Not implemented")}return eJ.slice(0,iJ)}},20:(JJ,ZJ)=>{var cJ=new Array(15);function eJ(JJ,ZJ){return 506832829*JJ>>>ZJ}function sJ(JJ,ZJ){return JJ[ZJ]+(JJ[ZJ+1]<<8)+(JJ[ZJ+2]<<16)+(JJ[ZJ+3]<<24)}function nJ(JJ,ZJ,cJ){return JJ[ZJ]===JJ[cJ]&&JJ[ZJ+1]===JJ[cJ+1]&&JJ[ZJ+2]===JJ[cJ+2]&&JJ[ZJ+3]===JJ[cJ+3]}function WJ(JJ,ZJ,cJ,eJ,sJ){return cJ<=60?(eJ[sJ]=cJ-1<<2,sJ+=1):cJ<256?(eJ[sJ]=240,eJ[sJ+1]=cJ-1,sJ+=2):(eJ[sJ]=244,eJ[sJ+1]=cJ-1&255,eJ[sJ+2]=cJ-1>>>8,sJ+=3),function(JJ,ZJ,cJ,eJ,sJ){var nJ;for(nJ=0;nJ<sJ;nJ++)cJ[eJ+nJ]=JJ[ZJ+nJ]}(JJ,ZJ,eJ,sJ,cJ),sJ+cJ}function PJ(JJ,ZJ,cJ,eJ){return eJ<12&&cJ<2048?(JJ[ZJ]=1+(eJ-4<<2)+(cJ>>>8<<5),JJ[ZJ+1]=255&cJ,ZJ+2):(JJ[ZJ]=2+(eJ-1<<2),JJ[ZJ+1]=255&cJ,JJ[ZJ+2]=cJ>>>8,ZJ+3)}function xJ(JJ,ZJ,cJ,eJ){for(;eJ>=68;)ZJ=PJ(JJ,ZJ,cJ,64),eJ-=64;return eJ>64&&(ZJ=PJ(JJ,ZJ,cJ,60),eJ-=60),PJ(JJ,ZJ,cJ,eJ)}function FJ(JJ,ZJ,PJ,FJ,iJ){for(var hJ=1;1<<hJ<=PJ&&hJ<=14;)hJ+=1;var SJ=32-(hJ-=1);"undefined"===typeof cJ[hJ]&&(cJ[hJ]=new Uint16Array(1<<hJ));var RJ,CJ=cJ[hJ];for(RJ=0;RJ<CJ.length;RJ++)CJ[RJ]=0;var tJ,gJ,pJ,qJ,jJ,IJ,wJ,LJ,AJ,bJ,EJ=ZJ+PJ,HJ=ZJ,aJ=ZJ,vJ=!0;if(PJ>=15)for(tJ=EJ-15,pJ=eJ(sJ(JJ,ZJ+=1),SJ);vJ;){IJ=32,qJ=ZJ;do{if(gJ=pJ,wJ=IJ>>>5,IJ+=1,qJ=(ZJ=qJ)+wJ,ZJ>tJ){vJ=!1;break}pJ=eJ(sJ(JJ,qJ),SJ),jJ=HJ+CJ[gJ],CJ[gJ]=ZJ-HJ}while(!nJ(JJ,ZJ,jJ));if(!vJ)break;iJ=WJ(JJ,aJ,ZJ-aJ,FJ,iJ);do{for(LJ=ZJ,AJ=4;ZJ+AJ<EJ&&JJ[ZJ+AJ]===JJ[jJ+AJ];)AJ+=1;if(ZJ+=AJ,iJ=xJ(FJ,iJ,LJ-jJ,AJ),aJ=ZJ,ZJ>=tJ){vJ=!1;break}CJ[eJ(sJ(JJ,ZJ-1),SJ)]=ZJ-1-HJ,jJ=HJ+CJ[bJ=eJ(sJ(JJ,ZJ),SJ)],CJ[bJ]=ZJ-HJ}while(nJ(JJ,ZJ,jJ));if(!vJ)break;pJ=eJ(sJ(JJ,ZJ+=1),SJ)}return aJ<EJ&&(iJ=WJ(JJ,aJ,EJ-aJ,FJ,iJ)),iJ}function iJ(JJ){this.array=JJ}iJ.prototype.maxCompressedLength=function(){var JJ=this.array.length;return 32+JJ+Math.floor(JJ/6)},iJ.prototype.compressToBuffer=function(JJ){var ZJ,cJ=this.array,eJ=cJ.length,sJ=0,nJ=0;for(nJ=function(JJ,ZJ,cJ){do{ZJ[cJ]=127&JJ,(JJ>>>=7)>0&&(ZJ[cJ]+=128),cJ+=1}while(JJ>0);return cJ}(eJ,JJ,nJ);sJ<eJ;)nJ=FJ(cJ,sJ,ZJ=Math.min(eJ-sJ,65536),JJ,nJ),sJ+=ZJ;return nJ},ZJ.b=iJ},16:(JJ,ZJ)=>{var cJ=[0,255,65535,16777215,4294967295];function eJ(JJ,ZJ,cJ,eJ,sJ){var nJ;for(nJ=0;nJ<sJ;nJ++)cJ[eJ+nJ]=JJ[ZJ+nJ]}function sJ(JJ,ZJ,cJ,eJ){var sJ;for(sJ=0;sJ<eJ;sJ++)JJ[ZJ+sJ]=JJ[ZJ-cJ+sJ]}function nJ(JJ){this.array=JJ,this.pos=0}nJ.prototype.readUncompressedLength=function(){for(var JJ,ZJ,cJ=0,eJ=0;eJ<32&&this.pos<this.array.length;){if(JJ=this.array[this.pos],this.pos+=1,(ZJ=127&JJ)<<eJ>>>eJ!==ZJ)return-1;if(cJ|=ZJ<<eJ,JJ<128)return cJ;eJ+=7}return-1},nJ.prototype.uncompressToBuffer=function(JJ){for(var ZJ,nJ,WJ,PJ,xJ=this.array,FJ=xJ.length,iJ=this.pos,hJ=0;iJ<xJ.length;)if(ZJ=xJ[iJ],iJ+=1,0===(3&ZJ)){if((nJ=1+(ZJ>>>2))>60){if(iJ+3>=FJ)return!1;WJ=nJ-60,nJ=1+((nJ=xJ[iJ]+(xJ[iJ+1]<<8)+(xJ[iJ+2]<<16)+(xJ[iJ+3]<<24))&cJ[WJ]),iJ+=WJ}if(iJ+nJ>FJ)return!1;eJ(xJ,iJ,JJ,hJ,nJ),iJ+=nJ,hJ+=nJ}else{switch(3&ZJ){case 1:nJ=4+(ZJ>>>2&7),PJ=xJ[iJ]+(ZJ>>>5<<8),iJ+=1;break;case 2:if(iJ+1>=FJ)return!1;nJ=1+(ZJ>>>2),PJ=xJ[iJ]+(xJ[iJ+1]<<8),iJ+=2;break;case 3:if(iJ+3>=FJ)return!1;nJ=1+(ZJ>>>2),PJ=xJ[iJ]+(xJ[iJ+1]<<8)+(xJ[iJ+2]<<16)+(xJ[iJ+3]<<24),iJ+=4}if(0===PJ||PJ>hJ)return!1;sJ(JJ,hJ,PJ,nJ),hJ+=nJ}return!0},ZJ.e=nJ}},ZJ={};var cJ=function cJ(eJ){var sJ=ZJ[eJ];if(void 0!==sJ)return sJ.exports;var nJ=ZJ[eJ]={exports:{}};return JJ[eJ](nJ,nJ.exports,cJ),nJ.exports}(13);function eJ(JJ){const ZJ=(new TextEncoder).encode(JJ);return{bytes:(0,cJ.c)(ZJ),inflatedBytes:ZJ.byteLength}}const sJ=self;self.onmessage=JJ=>{const{id:ZJ,text:cJ}=JJ.data,nJ={id:ZJ,...eJ(cJ)};sJ.postMessage(nJ,[nJ.bytes.buffer])}})();', "Worker", void 0, cJ.p + "replayDomChunk.worker.52d7641f.worker.js")
    }
    class WJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = JJ, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(JJ) {
        return new Promise(((ZJ, cJ) => {
          var eJ;
          const sJ = null !== (eJ = this.worker) && void 0 !== eJ ? eJ : this.start();
          if (null === sJ) return void cJ(this.failure);
          const nJ = this.nextId++;
          this.waiting.set(nJ, {
            resolve: ZJ,
            reject: cJ
          });
          const WJ = {
            id: nJ,
            text: JJ
          };
          sJ.postMessage(WJ), this.watchdog ??= this.startWatchdog()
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
          this.worker = new nJ
        } catch (JJ) {
          return this.broke(`didn't start: ${String(JJ)}`), null
        }
        return this.worker.onmessage = JJ => {
          const {
            id: ZJ,
            bytes: cJ,
            inflatedBytes: eJ
          } = JJ.data, sJ = this.waiting.get(ZJ);
          this.waiting.delete(ZJ), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === sJ || void 0 === sJ || sJ.resolve({
            bytes: cJ,
            inflatedBytes: eJ
          })
        }, this.worker.onerror = JJ => {
          this.broke(JJ.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const JJ = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - JJ > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(JJ) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${JJ}`), this.fail(new Error(`page recording worker failed: ${JJ}`))
      }
      fail(JJ) {
        var ZJ;
        this.failure ??= JJ, this.stopWatchdog(), null === (ZJ = this.worker) || void 0 === ZJ || ZJ.terminate(), this.worker = null;
        for (const {
            reject: cJ
          }
          of this.waiting.values()) cJ(JJ);
        this.waiting.clear()
      }
    }
  },
  41398: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(41401);

    function sJ(JJ) {
      const ZJ = (new TextEncoder).encode(JJ);
      return {
        bytes: (0, eJ.c)(ZJ),
        inflatedBytes: ZJ.byteLength
      }
    }
  },
  41447: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ
    });
    const eJ = 20;
    let sJ = Date.now() - performance.now();

    function nJ() {
      const JJ = performance.now(),
        ZJ = Date.now();
      return Math.abs(ZJ - (JJ + sJ)) > eJ && (sJ = ZJ - JJ), JJ + sJ
    }
  },
  41422: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ
    });
    var eJ = cJ(41425),
      sJ = cJ(1215);

    function nJ() {
      return {
        segmentUploadUrl: `${sJ.clientSideServerUrls.indexUrl}${eJ.i}`,
        manifestUrl: `${sJ.clientSideServerUrls.indexUrl}${eJ.f}`
      }
    }
  },
  41428: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ,
      c: () => nJ,
      e: () => sJ
    });
    const eJ = 32768;

    function sJ(JJ) {
      return (new TextEncoder).encode(JJ).byteLength
    }
    const nJ = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(JJ, ZJ, cJ, eJ) {
        if (this.inFlightBytes + cJ > 49152) return await fetch(JJ, ZJ);
        this.inFlightBytes += cJ, this.countLabel(eJ, 1);
        const sJ = () => {
          this.inFlightBytes -= cJ, this.countLabel(eJ, -1)
        };
        let nJ;
        try {
          nJ = await fetch(JJ, {
            ...ZJ,
            keepalive: !0
          })
        } catch (PJ) {
          var WJ;
          if (sJ(), null !== (WJ = ZJ.signal) && void 0 !== WJ && WJ.aborted) throw PJ;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", PJ), await fetch(JJ, ZJ)
        }
        return sJ(), nJ
      }
      isInFlight(JJ) {
        var ZJ;
        return (null !== (ZJ = this.inFlightLabels.get(JJ)) && void 0 !== ZJ ? ZJ : 0) > 0
      }
      sendBeacon(JJ, ZJ) {
        const cJ = sJ(ZJ);
        return !(this.inFlightBytes + cJ > 57344) && this.beaconSent(navigator.sendBeacon(JJ, new Blob([ZJ], {
          type: "text/plain"
        })), cJ)
      }
      sendUploadBeacon(JJ, ZJ, cJ) {
        return !(this.inFlightBytes + cJ > 40960) && this.beaconSent(navigator.sendBeacon(JJ, ZJ), cJ)
      }
      countLabel(JJ, ZJ) {
        var cJ;
        void 0 !== JJ && this.inFlightLabels.set(JJ, (null !== (cJ = this.inFlightLabels.get(JJ)) && void 0 !== cJ ? cJ : 0) + ZJ)
      }
      beaconSent(JJ, ZJ) {
        return JJ && (this.inFlightBytes += ZJ, setTimeout((() => {
          this.inFlightBytes -= ZJ
        }), 1e4)), JJ
      }
    }
  },
  41454: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ
    });
    var eJ = cJ(41428),
      sJ = cJ(1229);
    const nJ = 6e4;
    async function WJ(JJ, ZJ) {
      const cJ = JSON.stringify(ZJ);
      try {
        const ZJ = await eJ.c.fetch(JJ, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: cJ,
          signal: (0, sJ.n)(nJ)
        }, (0, eJ.e)(cJ));
        return await async function(JJ) {
          if (!JJ.ok) return 413 === JJ.status ? "refused" : "retryLater";
          const ZJ = await JJ.json();
          return "rejected" in ZJ ? (console.warn(`Session replay manifest refused: ${ZJ.reason}`), ZJ.retryable ? "retryLater" : "refused") : "uploaded"
        }(ZJ)
      } catch (WJ) {
        return console.warn("Session replay manifest upload failed.", WJ), "retryLater"
      }
    }
  },
  41462: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      g: () => xJ
    });
    var eJ = cJ(41428);
    const sJ = 16384,
      nJ = 100,
      WJ = (0, eJ.e)(',"domSegments":[]');

    function PJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sJ;
      const {
        domSegments: PJ,
        ...xJ
      } = JJ.manifest, FJ = () => ({
        ...JJ,
        manifest: {
          ...xJ,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), iJ = (0, eJ.e)(JSON.stringify(FJ())), hJ = [];
      let SJ = {
          request: FJ(),
          items: []
        },
        RJ = iJ;
      const CJ = (JJ, ZJ) => {
          var cJ;
          return "domSegments" === ZJ ? null !== (cJ = JJ.manifest.domSegments) && void 0 !== cJ ? cJ : [] : "creatorGrants" === ZJ ? JJ.creatorGrants : JJ.manifest[ZJ]
        },
        tJ = (JJ, ZJ, cJ) => cJ + (JJ.length > 0 ? 1 : "domSegments" === ZJ.list ? WJ : 0);
      for (const sJ of ZJ) {
        const JJ = (0, eJ.e)(JSON.stringify(sJ.value));
        let ZJ = CJ(SJ.request, sJ.list);
        SJ.items.length > 0 && (RJ + tJ(ZJ, sJ, JJ) > cJ || ZJ.length >= nJ) && (hJ.push(SJ), SJ = {
          request: FJ(),
          items: []
        }, RJ = iJ, ZJ = CJ(SJ.request, sJ.list)), RJ += tJ(ZJ, sJ, JJ), "domSegments" === sJ.list && (SJ.request.manifest.domSegments = ZJ), ZJ.push(sJ.value), SJ.items.push(sJ)
      }
      return hJ.push(SJ), hJ
    }

    function xJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sJ;
      return PJ(JJ, function(JJ) {
        var ZJ;
        return [...JJ.creatorGrants.map((JJ => ({
          list: "creatorGrants",
          value: JJ
        }))), ...JJ.manifest.games.map((JJ => ({
          list: "games",
          value: JJ
        }))), ...JJ.manifest.videoSegments.map((JJ => ({
          list: "videoSegments",
          value: JJ
        }))), ...JJ.manifest.telemetrySegments.map((JJ => ({
          list: "telemetrySegments",
          value: JJ
        }))), ...(null !== (ZJ = JJ.manifest.domSegments) && void 0 !== ZJ ? ZJ : []).map((JJ => ({
          list: "domSegments",
          value: JJ
        })))]
      }(JJ), ZJ).map((JJ => {
        let {
          request: ZJ
        } = JJ;
        return ZJ
      }))
    }
  },
  41438: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    class eJ extends Error {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(JJ), this.status = ZJ, this.storageCode = cJ
      }
    }
  },
  41425: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      f: () => sJ,
      h: () => nJ,
      i: () => eJ,
      l: () => WJ
    });
    const eJ = "/index/replay/segment-upload-url",
      sJ = "/index/replay/manifest";
    const nJ = 65536;

    function WJ(JJ) {
      return {
        count: Math.ceil(JJ.segmentDurationMs / JJ.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * JJ.bitrate / 8 * (JJ.partDurationMs / 1e3)) + 32768
      }
    }
    const PJ = 432e5
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);