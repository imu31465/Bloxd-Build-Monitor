export const id = 315;
export const ids = [315];
export const modules = {
  41809: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => HO
    });
    var kO = EO(6780);
    const LO = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function zO(OO) {
      return new Promise(((yO, EO) => {
        OO.onsuccess = () => {
          yO(OO.result)
        }, OO.onerror = () => {
          EO(OO.error)
        }
      }))
    }

    function nO(OO) {
      return new Promise(((yO, EO) => {
        OO.oncomplete = () => {
          yO()
        }, OO.onerror = () => {
          EO(OO.error)
        }, OO.onabort = () => {
          var yO;
          EO(null !== (yO = OO.error) && void 0 !== yO ? yO : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function dO(OO) {
      return IDBKeyRange.bound([OO], [OO, []])
    }

    function BO(OO, yO) {
      return IDBKeyRange.bound([OO, yO], [OO, yO, []])
    }
    class HO {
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
      putRecording(OO) {
        this.write(["recordings"], (yO => {
          yO.objectStore("recordings").put(OO)
        }))
      }
      putVideoSequence(OO, yO, EO) {
        this.write(["recordings", "videoSequences"], (kO => {
          kO.objectStore("recordings").put(OO), kO.objectStore("videoSequences").put({
            recordingId: OO.recordingId,
            segmentId: yO,
            sequence: EO
          })
        }))
      }
      appendVideo(OO, yO) {
        this.write(["videoHeaders", "videoChunks"], (EO => {
          EO.objectStore("videoHeaders").put(OO);
          const kO = EO.objectStore("videoChunks");
          for (const OO of yO) kO.put(OO)
        }))
      }
      putVideoProgress(OO, yO) {
        this.write(["videoProgress", "videoChunks"], (EO => {
          if (EO.objectStore("videoProgress").put(OO), yO > 0) {
            const {
              recordingId: kO,
              segmentId: LO
            } = OO;
            EO.objectStore("videoChunks").delete(IDBKeyRange.bound([kO, LO, 0], [kO, LO, yO], !1, !0))
          }
        }))
      }
      removeVideoChunks(OO, yO) {
        this.write(["videoChunks"], (EO => {
          EO.objectStore("videoChunks").delete(BO(OO, yO))
        }))
      }
      removeVideo(OO, yO) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (EO => {
          EO.objectStore("videoHeaders").delete([OO, yO]), EO.objectStore("videoChunks").delete(BO(OO, yO)), EO.objectStore("videoSequences").delete([OO, yO]), EO.objectStore("videoProgress").delete([OO, yO])
        }))
      }
      putTelemetry(OO) {
        this.write(["telemetry"], (yO => {
          yO.objectStore("telemetry").put(OO)
        }))
      }
      removeTelemetry(OO, yO) {
        this.write(["telemetry"], (EO => {
          EO.objectStore("telemetry").delete([OO, yO])
        }))
      }
      putDom(OO) {
        this.write(["dom"], (yO => {
          yO.objectStore("dom").put(OO)
        }))
      }
      queueDom(OO, yO, EO) {
        this.write(["recordings", "dom", "domTail"], (kO => {
          kO.objectStore("recordings").put(OO), kO.objectStore("dom").put(yO), kO.objectStore("domTail").delete(BO(yO.recordingId, EO))
        }), (kO => {
          console.warn(`Session replay couldn't journal page recording chunk ${yO.sequence}; a closing tab may lose it.`, kO), this.write(["recordings", "domTail"], (kO => {
            kO.objectStore("recordings").put(OO), kO.objectStore("domTail").delete(BO(yO.recordingId, EO))
          }))
        }))
      }
      putDomTail(OO) {
        this.tailRecordings.add(OO.recordingId), this.write(["domTail"], (yO => {
          yO.objectStore("domTail").put(OO)
        }))
      }
      removeDomTail(OO, yO) {
        this.write(["domTail"], (EO => {
          EO.objectStore("domTail").delete(BO(OO, yO))
        }))
      }
      removeDom(OO, yO) {
        this.write(["dom"], (EO => {
          EO.objectStore("dom").delete([OO, yO])
        }))
      }
      putTimeline(OO) {
        this.write(["timeline"], (yO => {
          yO.objectStore("timeline").put(OO)
        }))
      }
      removeTimeline(OO, yO) {
        0 !== yO.length && this.write(["timeline"], (EO => {
          const kO = EO.objectStore("timeline");
          for (const LO of yO) kO.delete([OO, LO])
        }))
      }
      async listRecordings() {
        const OO = await this.open();
        return await zO(OO.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(OO) {
        const yO = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          EO = dO(OO.recordingId),
          kO = OO => zO(yO.objectStore(OO).getAll(EO)),
          [LO, nO, BO, HO, QO, hO, VO, tO] = await Promise.all([kO("videoHeaders"), kO("videoChunks"), kO("videoSequences"), kO("videoProgress"), kO("telemetry"), kO("dom"), kO("domTail"), kO("timeline")]);
        return {
          recording: OO,
          telemetry: QO,
          dom: hO,
          domTails: VO,
          timeline: tO,
          video: LO.map((OO => {
            var yO, EO, kO;
            return {
              header: OO,
              sequence: null !== (yO = null === (EO = BO.find((yO => yO.segmentId === OO.segmentId))) || void 0 === EO ? void 0 : EO.sequence) && void 0 !== yO ? yO : null,
              progress: null !== (kO = HO.find((yO => yO.segmentId === OO.segmentId))) && void 0 !== kO ? kO : null,
              chunks: nO.filter((yO => yO.segmentId === OO.segmentId))
            }
          }))
        }
      }
      async deleteRecording(OO) {
        const yO = (await this.open()).transaction([...LO], "readwrite");
        yO.objectStore("recordings").delete(OO);
        for (const EO of LO.slice(1)) yO.objectStore(EO).delete(dO(OO));
        await nO(yO)
      }
      async forgetSent(OO, yO) {
        const EO = (await this.open()).transaction([...LO], "readwrite"),
          {
            recordingId: kO
          } = OO;
        EO.objectStore("recordings").put(OO);
        for (const LO of yO.videoSegmentIds) EO.objectStore("videoHeaders").delete([kO, LO]), EO.objectStore("videoChunks").delete(BO(kO, LO)), EO.objectStore("videoSequences").delete([kO, LO]), EO.objectStore("videoProgress").delete([kO, LO]);
        for (const LO of yO.telemetrySequences) EO.objectStore("telemetry").delete([kO, LO]);
        for (const LO of yO.domSequences) EO.objectStore("dom").delete([kO, LO]);
        for (const LO of yO.domTailChunks) EO.objectStore("domTail").delete(BO(kO, LO));
        for (const LO of yO.timelineUuids) EO.objectStore("timeline").delete([kO, LO]);
        await nO(EO)
      }
      write(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OO => {
          this.fail(OO)
        };
        if (this.failed) return;
        const kO = kO => {
          try {
            var LO;
            const zO = kO.transaction(OO, "readwrite");
            yO(zO), null === (LO = zO.commit) || void 0 === LO || LO.call(zO), nO(zO).catch(EO)
          } catch (zO) {
            EO(zO)
          }
        };
        null === this.db ? this.open().then(kO, (OO => {
          this.fail(OO)
        })) : kO(this.db)
      }
      fail(OO) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", OO), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const OO = OO => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", OO)
        };
        try {
          const yO = this.db.transaction(["domTail"], "readwrite");
          for (const OO of this.tailRecordings) yO.objectStore("domTail").delete(dO(OO));
          nO(yO).catch(OO)
        } catch (yO) {
          OO(yO)
        }
      }
      open() {
        return this.opening ??= new Promise(((OO, yO) => {
          const EO = indexedDB.open(kO.m, 5);
          EO.onupgradeneeded = OO => {
            const yO = EO.result;
            OO.oldVersion < 1 && (yO.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), yO.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), yO.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), yO.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), yO.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), OO.oldVersion < 2 && yO.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), OO.oldVersion < 3 && yO.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), OO.oldVersion < 4 && yO.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), yO.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let LO = !1;
          EO.onblocked = () => {
            LO = !0, yO(new Error("An older tab holds the upload journal at an earlier version"))
          }, EO.onsuccess = () => {
            LO ? EO.result.close() : (this.db = EO.result, this.db.onversionchange = () => {
              var OO;
              this.dropTails(), null === (OO = this.db) || void 0 === OO || OO.close(), this.db = null, this.opening = null
            }, OO(EO.result))
          }, EO.onerror = () => {
            yO(EO.error)
          }
        })), this.opening
      }
    }
  },
  41770: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO,
      f: () => zO,
      g: () => dO
    });
    var kO = EO(41755);
    const LO = new TextEncoder;

    function zO(OO, yO) {
      return new Blob([LO.encode(`${JSON.stringify(OO)}\n`), yO], {
        type: "text/plain"
      })
    }
    class nO {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = OO, this.relay = yO, this.nowMs = EO, this.refused = !1, this.skipUntilMs = 0
      }
      async send(OO, yO, EO, LO, nO) {
        if (this.goesDirect(yO, EO)) return null;
        const dO = zO({
            token: this.token,
            contentType: EO,
            target: OO
          }, yO),
          BO = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: dO,
            signal: LO
          };
        let HO;
        try {
          const OO = yO.byteLength <= kO.b ? await kO.f.fetch(this.relay.url, BO, dO.size, EO) : await fetch(this.relay.url, BO);
          if (!OO.ok) throw new Error(`HTTP ${OO.status}`);
          if (HO = await OO.json(), "refused" !== HO.outcome && ("forwarded" !== HO.outcome || !Number.isInteger(HO.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(HO)}`)
        } catch (QO) {
          if (!0 === (null === nO || void 0 === nO ? void 0 : nO.aborted)) throw QO;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", QO), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === HO.outcome ? (console.info(`Session replay's part joiner refused to relay (${HO.reason}); uploading straight to storage.`), this.refused = !0, null) : HO.status
      }
      beacon(OO, yO, EO, kO) {
        if (this.goesDirect(yO, EO)) return null;
        const LO = zO({
          token: this.token,
          contentType: EO,
          target: OO
        }, yO);
        return kO.sendUploadBeacon(this.relay.url, LO, LO.size)
      }
      goesDirect(OO, yO) {
        return this.refused || this.nowMs() < this.skipUntilMs || OO.byteLength > this.relay.maxBytes || "video/mp4" === yO
      }
    }

    function dO(OO) {
      return void 0 === (null === OO || void 0 === OO ? void 0 : OO.relay) ? null : new nO(OO.token, OO.relay)
    }
    class BO {
      constructor() {
        this.relays = new Map
      }
      for (OO) {
        let yO = this.relays.get(OO.recordingId);
        return void 0 === yO && (yO = dO(OO.partJoiner), this.relays.set(OO.recordingId, yO)), yO
      }
    }
  },
  41777: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => gO,
      e: () => tO,
      g: () => BO
    });
    var kO = EO(41755),
      LO = EO(1378),
      zO = EO(41775);
    const nO = 1024;

    function dO(OO) {
      return 6e4 + Math.ceil(OO / 16384 * 1e3)
    }

    function BO(OO, yO, EO) {
      const LO = new FormData;
      let zO = yO.byteLength + nO;
      for (const [nO, dO] of Object.entries(OO.fields)) LO.append(nO, dO), zO += (0, kO.h)(nO) + (0, kO.h)(dO);
      return LO.append("file", new Blob([yO], {
        type: EO
      })), {
        form: LO,
        byteLength: zO
      }
    }

    function HO(OO, yO, EO) {
      return new zO.b(`Segment ${OO} failed with ${yO}${null===EO?"":` (${EO})`}`, yO, EO)
    }

    function QO(OO) {
      if (OO < 200 || OO > 299) throw HO("POST", OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function hO(OO, yO) {
      if ((OO < 200 || OO > 299) && (!yO || 412 !== OO)) throw HO("PUT", OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function VO(OO) {
      var yO, EO;
      if (OO.ok) return null;
      let kO;
      try {
        kO = await OO.text()
      } catch (LO) {
        return console.warn("Session replay couldn't read storage's error answer", LO), null
      }
      return null !== (yO = null === (EO = /<Code>([^<]+)<\/Code>/.exec(kO)) || void 0 === EO ? void 0 : EO[1]) && void 0 !== yO ? yO : null
    }
    class tO {
      constructor(OO) {
        var yO;
        let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = OO, this.deadline = void 0, this.relay = void 0, this.deadline = EO.deadline, this.relay = null !== (yO = EO.relay) && void 0 !== yO ? yO : null
      }
      requestPutUrl(OO) {
        return this.presign(OO)
      }
      requestPostTargets(OO) {
        return this.presign(OO)
      }
      async presign(OO) {
        const yO = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(OO),
          signal: this.signal(6e4)
        });
        if (!yO.ok) throw new zO.b(`Segment presign failed with ${yO.status}`, yO.status);
        return await yO.json()
      }
      async put(OO, yO, EO, LO) {
        const zO = await this.sendThroughRelay({
          method: "PUT",
          url: OO,
          ifNoneMatch: LO
        }, yO, EO);
        if (null !== zO) return void hO(zO, LO);
        const nO = {
            method: "PUT",
            headers: {
              "Content-Type": EO,
              ...LO ? {
                "If-None-Match": "*"
              } : {}
            },
            body: yO,
            signal: this.signal(dO(yO.byteLength))
          },
          BO = yO.byteLength <= kO.b ? await kO.f.fetch(OO, nO, yO.byteLength, EO) : await fetch(OO, nO);
        hO(BO.status, LO, await VO(BO))
      }
      async post(OO, yO, EO) {
        const LO = await this.sendThroughRelay({
          method: "POST",
          url: OO.url,
          fields: OO.fields
        }, yO, EO);
        if (null !== LO) return void QO(LO);
        const {
          form: zO,
          byteLength: nO
        } = BO(OO, yO, EO), HO = {
          method: "POST",
          body: zO,
          signal: this.signal(dO(nO))
        }, hO = nO <= kO.b ? await kO.f.fetch(OO.url, HO, nO, EO) : await fetch(OO.url, HO);
        QO(hO.status, await VO(hO))
      }
      async sendThroughRelay(OO, yO, EO) {
        return null === this.relay ? null : await this.relay.send(OO, yO, EO, this.signal(dO(yO.byteLength)), this.deadline)
      }
      signal(OO) {
        const yO = (0, LO.B)(OO);
        return void 0 === this.deadline ? yO : (0, LO.p)([this.deadline, yO])
      }
    }
    class gO {
      async requestPutUrl(OO) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(OO) {
        return {
          targets: Array.from({
            length: OO.parts.count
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
  41732: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO
    });
    var kO = EO(40432),
      LO = EO.n(kO);

    function zO() {
      return LO()('(()=>{var OO={10:(OO,yO,EO)=>{function kO(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function LO(OO){return OO instanceof Uint8Array&&(!kO()||!Buffer.isBuffer(OO))}function zO(OO){return OO instanceof ArrayBuffer}function nO(OO){return!!kO()&&Buffer.isBuffer(OO)}var dO=EO(12).c,BO=EO(16).d,HO="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";yO.c=function(OO){if(!LO(OO)&&!zO(OO)&&!nO(OO))throw new TypeError(HO);var yO=!1,EO=!1;LO(OO)?yO=!0:zO(OO)&&(EO=!0,OO=new Uint8Array(OO));var kO,dO,QO,hO=new BO(OO),VO=hO.maxCompressedLength();if(yO?(kO=new Uint8Array(VO),QO=hO.compressToBuffer(kO)):EO?(kO=new ArrayBuffer(VO),dO=new Uint8Array(kO),QO=hO.compressToBuffer(dO)):(kO=Buffer.alloc(VO),QO=hO.compressToBuffer(kO)),!kO.slice){var tO=new Uint8Array(Array.prototype.slice.call(kO,0,QO));if(yO)return tO;if(EO)return tO.buffer;throw new Error("Not implemented")}return kO.slice(0,QO)}},16:(OO,yO)=>{var EO=new Array(15);function kO(OO,yO){return 506832829*OO>>>yO}function LO(OO,yO){return OO[yO]+(OO[yO+1]<<8)+(OO[yO+2]<<16)+(OO[yO+3]<<24)}function zO(OO,yO,EO){return OO[yO]===OO[EO]&&OO[yO+1]===OO[EO+1]&&OO[yO+2]===OO[EO+2]&&OO[yO+3]===OO[EO+3]}function nO(OO,yO,EO,kO,LO){return EO<=60?(kO[LO]=EO-1<<2,LO+=1):EO<256?(kO[LO]=240,kO[LO+1]=EO-1,LO+=2):(kO[LO]=244,kO[LO+1]=EO-1&255,kO[LO+2]=EO-1>>>8,LO+=3),function(OO,yO,EO,kO,LO){var zO;for(zO=0;zO<LO;zO++)EO[kO+zO]=OO[yO+zO]}(OO,yO,kO,LO,EO),LO+EO}function dO(OO,yO,EO,kO){return kO<12&&EO<2048?(OO[yO]=1+(kO-4<<2)+(EO>>>8<<5),OO[yO+1]=255&EO,yO+2):(OO[yO]=2+(kO-1<<2),OO[yO+1]=255&EO,OO[yO+2]=EO>>>8,yO+3)}function BO(OO,yO,EO,kO){for(;kO>=68;)yO=dO(OO,yO,EO,64),kO-=64;return kO>64&&(yO=dO(OO,yO,EO,60),kO-=60),dO(OO,yO,EO,kO)}function HO(OO,yO,dO,HO,QO){for(var hO=1;1<<hO<=dO&&hO<=14;)hO+=1;var VO=32-(hO-=1);"undefined"===typeof EO[hO]&&(EO[hO]=new Uint16Array(1<<hO));var tO,gO=EO[hO];for(tO=0;tO<gO.length;tO++)gO[tO]=0;var wO,bO,DO,UO,RO,KO,cO,FO,fO,GO,ZO=yO+dO,vO=yO,JO=yO,pO=!0;if(dO>=15)for(wO=ZO-15,DO=kO(LO(OO,yO+=1),VO);pO;){KO=32,UO=yO;do{if(bO=DO,cO=KO>>>5,KO+=1,UO=(yO=UO)+cO,yO>wO){pO=!1;break}DO=kO(LO(OO,UO),VO),RO=vO+gO[bO],gO[bO]=yO-vO}while(!zO(OO,yO,RO));if(!pO)break;QO=nO(OO,JO,yO-JO,HO,QO);do{for(FO=yO,fO=4;yO+fO<ZO&&OO[yO+fO]===OO[RO+fO];)fO+=1;if(yO+=fO,QO=BO(HO,QO,FO-RO,fO),JO=yO,yO>=wO){pO=!1;break}gO[kO(LO(OO,yO-1),VO)]=yO-1-vO,RO=vO+gO[GO=kO(LO(OO,yO),VO)],gO[GO]=yO-vO}while(zO(OO,yO,RO));if(!pO)break;DO=kO(LO(OO,yO+=1),VO)}return JO<ZO&&(QO=nO(OO,JO,ZO-JO,HO,QO)),QO}function QO(OO){this.array=OO}QO.prototype.maxCompressedLength=function(){var OO=this.array.length;return 32+OO+Math.floor(OO/6)},QO.prototype.compressToBuffer=function(OO){var yO,EO=this.array,kO=EO.length,LO=0,zO=0;for(zO=function(OO,yO,EO){do{yO[EO]=127&OO,(OO>>>=7)>0&&(yO[EO]+=128),EO+=1}while(OO>0);return EO}(kO,OO,zO);LO<kO;)zO=HO(EO,LO,yO=Math.min(kO-LO,65536),OO,zO),LO+=yO;return zO},yO.d=QO},12:(OO,yO)=>{var EO=[0,255,65535,16777215,4294967295];function kO(OO,yO,EO,kO,LO){var zO;for(zO=0;zO<LO;zO++)EO[kO+zO]=OO[yO+zO]}function LO(OO,yO,EO,kO){var LO;for(LO=0;LO<kO;LO++)OO[yO+LO]=OO[yO-EO+LO]}function zO(OO){this.array=OO,this.pos=0}zO.prototype.readUncompressedLength=function(){for(var OO,yO,EO=0,kO=0;kO<32&&this.pos<this.array.length;){if(OO=this.array[this.pos],this.pos+=1,(yO=127&OO)<<kO>>>kO!==yO)return-1;if(EO|=yO<<kO,OO<128)return EO;kO+=7}return-1},zO.prototype.uncompressToBuffer=function(OO){for(var yO,zO,nO,dO,BO=this.array,HO=BO.length,QO=this.pos,hO=0;QO<BO.length;)if(yO=BO[QO],QO+=1,0===(3&yO)){if((zO=1+(yO>>>2))>60){if(QO+3>=HO)return!1;nO=zO-60,zO=1+((zO=BO[QO]+(BO[QO+1]<<8)+(BO[QO+2]<<16)+(BO[QO+3]<<24))&EO[nO]),QO+=nO}if(QO+zO>HO)return!1;kO(BO,QO,OO,hO,zO),QO+=zO,hO+=zO}else{switch(3&yO){case 1:zO=4+(yO>>>2&7),dO=BO[QO]+(yO>>>5<<8),QO+=1;break;case 2:if(QO+1>=HO)return!1;zO=1+(yO>>>2),dO=BO[QO]+(BO[QO+1]<<8),QO+=2;break;case 3:if(QO+3>=HO)return!1;zO=1+(yO>>>2),dO=BO[QO]+(BO[QO+1]<<8)+(BO[QO+2]<<16)+(BO[QO+3]<<24),QO+=4}if(0===dO||dO>hO)return!1;LO(OO,hO,dO,zO),hO+=zO}return!0},yO.c=zO}},yO={};var EO=function EO(kO){var LO=yO[kO];if(void 0!==LO)return LO.exports;var zO=yO[kO]={exports:{}};return OO[kO](zO,zO.exports,EO),zO.exports}(10);function kO(OO){const yO=(new TextEncoder).encode(OO);return{bytes:(0,EO.c)(yO),inflatedBytes:yO.byteLength}}const LO=self;self.onmessage=OO=>{const{id:yO,text:EO}=OO.data,zO={id:yO,...kO(EO)};LO.postMessage(zO,[zO.bytes.buffer])}})();', "Worker", void 0, EO.p + "replayDomChunk.worker.b77df6d1.worker.js")
    }
    class nO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = OO, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(OO) {
        return new Promise(((yO, EO) => {
          var kO;
          const LO = null !== (kO = this.worker) && void 0 !== kO ? kO : this.start();
          if (null === LO) return void EO(this.failure);
          const zO = this.nextId++;
          this.waiting.set(zO, {
            resolve: yO,
            reject: EO
          });
          const nO = {
            id: zO,
            text: OO
          };
          LO.postMessage(nO), this.watchdog ??= this.startWatchdog()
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
          this.worker = new zO
        } catch (OO) {
          return this.broke(`didn't start: ${String(OO)}`), null
        }
        return this.worker.onmessage = OO => {
          const {
            id: yO,
            bytes: EO,
            inflatedBytes: kO
          } = OO.data, LO = this.waiting.get(yO);
          this.waiting.delete(yO), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === LO || void 0 === LO || LO.resolve({
            bytes: EO,
            inflatedBytes: kO
          })
        }, this.worker.onerror = OO => {
          this.broke(OO.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const OO = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - OO > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(OO) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${OO}`), this.fail(new Error(`page recording worker failed: ${OO}`))
      }
      fail(OO) {
        var yO;
        this.failure ??= OO, this.stopWatchdog(), null === (yO = this.worker) || void 0 === yO || yO.terminate(), this.worker = null;
        for (const {
            reject: EO
          }
          of this.waiting.values()) EO(OO);
        this.waiting.clear()
      }
    }
  },
  41713: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO
    });
    var kO = EO(41718);

    function LO(OO) {
      const yO = (new TextEncoder).encode(OO);
      return {
        bytes: (0, kO.e)(yO),
        inflatedBytes: yO.byteLength
      }
    }
  },
  41735: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    const kO = 20;
    let LO = Date.now() - performance.now();

    function zO() {
      const OO = performance.now(),
        yO = Date.now();
      return Math.abs(yO - (OO + LO)) > kO && (LO = yO - OO), OO + LO
    }
  },
  41744: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO
    });
    var kO = EO(41746),
      LO = EO(41750),
      zO = EO(1363);

    function nO() {
      return {
        segmentUploadUrl: `${zO.clientSideServerUrls.indexUrl}${kO.o}`,
        manifestUrl: `${zO.clientSideServerUrls.indexUrl}${kO.j}`,
        timeline: {
          url: `${zO.clientSideServerUrls.indexUrl}${LO.j}`,
          maxEvents: LO.d,
          maxBodyBytes: LO.c
        }
      }
    }
  },
  41755: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO,
      f: () => nO,
      h: () => zO
    });
    var kO = EO(2040);
    const LO = 32768;

    function zO(OO) {
      return (new TextEncoder).encode(OO).byteLength
    }
    const nO = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(OO, yO, EO, LO, zO) {
        if (this.inFlightBytes + EO > 49152) return await fetch(OO, yO);
        this.inFlightBytes += EO, this.countLabel(LO, 1), null === zO || void 0 === zO || zO(!0);
        const nO = () => {
          this.inFlightBytes -= EO, this.countLabel(LO, -1)
        };
        let dO;
        try {
          dO = await fetch(OO, {
            ...yO,
            keepalive: !0
          })
        } catch (HO) {
          var BO;
          if (nO(), null !== (BO = yO.signal) && void 0 !== BO && BO.aborted || (0, kO.c)()) throw HO;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", HO), null === zO || void 0 === zO || zO(!1), await fetch(OO, yO)
        }
        return nO(), dO
      }
      isInFlight(OO) {
        var yO;
        return (null !== (yO = this.inFlightLabels.get(OO)) && void 0 !== yO ? yO : 0) > 0
      }
      sendBeacon(OO, yO) {
        const EO = zO(yO);
        return !(this.inFlightBytes + EO > 57344) && this.beaconSent(navigator.sendBeacon(OO, new Blob([yO], {
          type: "text/plain"
        })), EO)
      }
      sendUploadBeacon(OO, yO, EO) {
        return !(this.inFlightBytes + EO > 40960) && this.beaconSent(navigator.sendBeacon(OO, yO), EO)
      }
      countLabel(OO, yO) {
        var EO;
        void 0 !== OO && this.inFlightLabels.set(OO, (null !== (EO = this.inFlightLabels.get(OO)) && void 0 !== EO ? EO : 0) + yO)
      }
      beaconSent(OO, yO) {
        return OO && (this.inFlightBytes += yO, setTimeout((() => {
          this.inFlightBytes -= yO
        }), 1e4)), OO
      }
    }
  },
  41757: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO
    });
    var kO = EO(41755),
      LO = EO(1378);
    const zO = 6e4;
    async function nO(OO, yO) {
      const EO = JSON.stringify(yO);
      try {
        const yO = await kO.f.fetch(OO, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: EO,
          signal: (0, LO.B)(zO)
        }, (0, kO.h)(EO));
        return await async function(OO) {
          if (!OO.ok) return 413 === OO.status ? "refused" : "retryLater";
          const yO = await OO.json();
          return "rejected" in yO ? (console.warn(`Session replay manifest refused: ${yO.reason}`), yO.retryable ? "retryLater" : "refused") : "uploaded"
        }(yO)
      } catch (nO) {
        return console.warn("Session replay manifest upload failed.", nO), "retryLater"
      }
    }
  },
  41763: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      d: () => BO
    });
    var kO = EO(41755);
    const LO = 16384,
      zO = 100,
      nO = (0, kO.h)(',"domSegments":[]');

    function dO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LO;
      const {
        domSegments: dO,
        ...BO
      } = OO.manifest, HO = () => ({
        ...OO,
        manifest: {
          ...BO,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), QO = (0, kO.h)(JSON.stringify(HO())), hO = [];
      let VO = {
          request: HO(),
          items: []
        },
        tO = QO;
      const gO = (OO, yO) => {
          var EO;
          return "domSegments" === yO ? null !== (EO = OO.manifest.domSegments) && void 0 !== EO ? EO : [] : "creatorGrants" === yO ? OO.creatorGrants : OO.manifest[yO]
        },
        wO = (OO, yO, EO) => EO + (OO.length > 0 ? 1 : "domSegments" === yO.list ? nO : 0);
      for (const LO of yO) {
        const OO = (0, kO.h)(JSON.stringify(LO.value));
        let yO = gO(VO.request, LO.list);
        VO.items.length > 0 && (tO + wO(yO, LO, OO) > EO || yO.length >= zO) && (hO.push(VO), VO = {
          request: HO(),
          items: []
        }, tO = QO, yO = gO(VO.request, LO.list)), tO += wO(yO, LO, OO), "domSegments" === LO.list && (VO.request.manifest.domSegments = yO), yO.push(LO.value), VO.items.push(LO)
      }
      return hO.push(VO), hO
    }

    function BO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LO;
      return dO(OO, function(OO) {
        var yO;
        return [...OO.creatorGrants.map((OO => ({
          list: "creatorGrants",
          value: OO
        }))), ...OO.manifest.games.map((OO => ({
          list: "games",
          value: OO
        }))), ...OO.manifest.videoSegments.map((OO => ({
          list: "videoSegments",
          value: OO
        }))), ...OO.manifest.telemetrySegments.map((OO => ({
          list: "telemetrySegments",
          value: OO
        }))), ...(null !== (yO = OO.manifest.domSegments) && void 0 !== yO ? yO : []).map((OO => ({
          list: "domSegments",
          value: OO
        })))]
      }(OO), yO).map((OO => {
        let {
          request: yO
        } = OO;
        return yO
      }))
    }
  },
  41775: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO
    });
    class kO extends Error {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(OO), this.status = yO, this.storageCode = EO
      }
    }
  },
  41750: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO,
      d: () => zO,
      e: () => nO,
      h: () => dO,
      j: () => kO
    });
    const kO = "/index/replay/timeline",
      LO = 102400,
      zO = 100,
      nO = 64,
      dO = 32768
  },
  41746: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      f: () => BO,
      j: () => LO,
      k: () => zO,
      o: () => kO,
      s: () => nO
    });
    const kO = "/index/replay/segment-upload-url",
      LO = "/index/replay/manifest";
    const zO = 65536;

    function nO(OO) {
      return {
        count: Math.ceil(OO.segmentDurationMs / OO.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * OO.bitrate / 8 * (OO.partDurationMs / 1e3)) + 32768
      }
    }
    const dO = 24576,
      BO = (Math.ceil(dO / 3), 432e5)
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);