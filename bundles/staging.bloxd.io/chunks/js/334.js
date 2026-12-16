export const id = 334;
export const ids = [334];
export const modules = {
  42941: (II, JI, iI) => {
    iI.d(JI, {
      d: () => MI
    });
    var pI = iI(7359);
    const rI = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function mI(II) {
      return new Promise(((JI, iI) => {
        II.onsuccess = () => {
          JI(II.result)
        }, II.onerror = () => {
          iI(II.error)
        }
      }))
    }

    function EI(II) {
      return new Promise(((JI, iI) => {
        II.oncomplete = () => {
          JI()
        }, II.onerror = () => {
          iI(II.error)
        }, II.onabort = () => {
          var JI;
          iI(null !== (JI = II.error) && void 0 !== JI ? JI : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function gI(II) {
      return IDBKeyRange.bound([II], [II, []])
    }

    function wI(II, JI) {
      return IDBKeyRange.bound([II, JI], [II, JI, []])
    }
    class MI {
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
      putRecording(II) {
        this.write(["recordings"], (JI => {
          JI.objectStore("recordings").put(II)
        }))
      }
      putVideoSequence(II, JI, iI) {
        this.write(["recordings", "videoSequences"], (pI => {
          pI.objectStore("recordings").put(II), pI.objectStore("videoSequences").put({
            recordingId: II.recordingId,
            segmentId: JI,
            sequence: iI
          })
        }))
      }
      appendVideo(II, JI) {
        this.write(["videoHeaders", "videoChunks"], (iI => {
          iI.objectStore("videoHeaders").put(II);
          const pI = iI.objectStore("videoChunks");
          for (const II of JI) pI.put(II)
        }))
      }
      putVideoProgress(II, JI) {
        this.write(["videoProgress", "videoChunks"], (iI => {
          if (iI.objectStore("videoProgress").put(II), JI > 0) {
            const {
              recordingId: pI,
              segmentId: rI
            } = II;
            iI.objectStore("videoChunks").delete(IDBKeyRange.bound([pI, rI, 0], [pI, rI, JI], !1, !0))
          }
        }))
      }
      removeVideoChunks(II, JI) {
        this.write(["videoChunks"], (iI => {
          iI.objectStore("videoChunks").delete(wI(II, JI))
        }))
      }
      removeVideo(II, JI) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (iI => {
          iI.objectStore("videoHeaders").delete([II, JI]), iI.objectStore("videoChunks").delete(wI(II, JI)), iI.objectStore("videoSequences").delete([II, JI]), iI.objectStore("videoProgress").delete([II, JI])
        }))
      }
      putTelemetry(II) {
        this.write(["telemetry"], (JI => {
          JI.objectStore("telemetry").put(II)
        }))
      }
      removeTelemetry(II, JI) {
        this.write(["telemetry"], (iI => {
          iI.objectStore("telemetry").delete([II, JI])
        }))
      }
      putDom(II) {
        this.write(["dom"], (JI => {
          JI.objectStore("dom").put(II)
        }))
      }
      queueDom(II, JI, iI) {
        this.write(["recordings", "dom", "domTail"], (pI => {
          pI.objectStore("recordings").put(II), pI.objectStore("dom").put(JI), pI.objectStore("domTail").delete(wI(JI.recordingId, iI))
        }), (pI => {
          console.warn(`Session replay couldn't journal page recording chunk ${JI.sequence}; a closing tab may lose it.`, pI), this.write(["recordings", "domTail"], (pI => {
            pI.objectStore("recordings").put(II), pI.objectStore("domTail").delete(wI(JI.recordingId, iI))
          }))
        }))
      }
      putDomTail(II) {
        this.tailRecordings.add(II.recordingId), this.write(["domTail"], (JI => {
          JI.objectStore("domTail").put(II)
        }))
      }
      removeDomTail(II, JI) {
        this.write(["domTail"], (iI => {
          iI.objectStore("domTail").delete(wI(II, JI))
        }))
      }
      removeDom(II, JI) {
        this.write(["dom"], (iI => {
          iI.objectStore("dom").delete([II, JI])
        }))
      }
      putTimeline(II) {
        this.write(["timeline"], (JI => {
          JI.objectStore("timeline").put(II)
        }))
      }
      removeTimeline(II, JI) {
        0 !== JI.length && this.write(["timeline"], (iI => {
          const pI = iI.objectStore("timeline");
          for (const rI of JI) pI.delete([II, rI])
        }))
      }
      async listRecordings() {
        const II = await this.open();
        return await mI(II.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(II) {
        const JI = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          iI = gI(II.recordingId),
          pI = II => mI(JI.objectStore(II).getAll(iI)),
          [rI, EI, wI, MI, uI, xI, kI, eI] = await Promise.all([pI("videoHeaders"), pI("videoChunks"), pI("videoSequences"), pI("videoProgress"), pI("telemetry"), pI("dom"), pI("domTail"), pI("timeline")]);
        return {
          recording: II,
          telemetry: uI,
          dom: xI,
          domTails: kI,
          timeline: eI,
          video: rI.map((II => {
            var JI, iI, pI;
            return {
              header: II,
              sequence: null !== (JI = null === (iI = wI.find((JI => JI.segmentId === II.segmentId))) || void 0 === iI ? void 0 : iI.sequence) && void 0 !== JI ? JI : null,
              progress: null !== (pI = MI.find((JI => JI.segmentId === II.segmentId))) && void 0 !== pI ? pI : null,
              chunks: EI.filter((JI => JI.segmentId === II.segmentId))
            }
          }))
        }
      }
      async deleteRecording(II) {
        const JI = (await this.open()).transaction([...rI], "readwrite");
        JI.objectStore("recordings").delete(II);
        for (const iI of rI.slice(1)) JI.objectStore(iI).delete(gI(II));
        await EI(JI)
      }
      async forgetSent(II, JI) {
        const iI = (await this.open()).transaction([...rI], "readwrite"),
          {
            recordingId: pI
          } = II;
        iI.objectStore("recordings").put(II);
        for (const rI of JI.videoSegmentIds) iI.objectStore("videoHeaders").delete([pI, rI]), iI.objectStore("videoChunks").delete(wI(pI, rI)), iI.objectStore("videoSequences").delete([pI, rI]), iI.objectStore("videoProgress").delete([pI, rI]);
        for (const rI of JI.telemetrySequences) iI.objectStore("telemetry").delete([pI, rI]);
        for (const rI of JI.domSequences) iI.objectStore("dom").delete([pI, rI]);
        for (const rI of JI.domTailChunks) iI.objectStore("domTail").delete(wI(pI, rI));
        for (const rI of JI.timelineUuids) iI.objectStore("timeline").delete([pI, rI]);
        await EI(iI)
      }
      write(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : II => {
          this.fail(II)
        };
        if (this.failed) return;
        const pI = pI => {
          try {
            var rI;
            const mI = pI.transaction(II, "readwrite");
            JI(mI), null === (rI = mI.commit) || void 0 === rI || rI.call(mI), EI(mI).catch(iI)
          } catch (mI) {
            iI(mI)
          }
        };
        null === this.db ? this.open().then(pI, (II => {
          this.fail(II)
        })) : pI(this.db)
      }
      fail(II) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", II), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const II = II => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", II)
        };
        try {
          const JI = this.db.transaction(["domTail"], "readwrite");
          for (const II of this.tailRecordings) JI.objectStore("domTail").delete(gI(II));
          EI(JI).catch(II)
        } catch (JI) {
          II(JI)
        }
      }
      open() {
        return this.opening ??= new Promise(((II, JI) => {
          const iI = indexedDB.open(pI.g, 5);
          iI.onupgradeneeded = II => {
            const JI = iI.result;
            II.oldVersion < 1 && (JI.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), JI.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), JI.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), JI.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), JI.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), II.oldVersion < 2 && JI.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), II.oldVersion < 3 && JI.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), II.oldVersion < 4 && JI.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), JI.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let rI = !1;
          iI.onblocked = () => {
            rI = !0, JI(new Error("An older tab holds the upload journal at an earlier version"))
          }, iI.onsuccess = () => {
            rI ? iI.result.close() : (this.db = iI.result, this.db.onversionchange = () => {
              var II;
              this.dropTails(), null === (II = this.db) || void 0 === II || II.close(), this.db = null, this.opening = null
            }, II(iI.result))
          }, iI.onerror = () => {
            JI(iI.error)
          }
        })), this.opening
      }
    }
  },
  42894: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      g: () => mI,
      h: () => gI
    });
    var pI = iI(42882);
    const rI = new TextEncoder;

    function mI(II, JI) {
      return new Blob([rI.encode(`${JSON.stringify(II)}\n`), JI], {
        type: "text/plain"
      })
    }
    class EI {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = II, this.relay = JI, this.nowMs = iI, this.refused = !1, this.skipUntilMs = 0
      }
      async send(II, JI, iI, rI, EI) {
        if (this.goesDirect(JI, iI)) return null;
        const gI = mI({
            token: this.token,
            contentType: iI,
            target: II
          }, JI),
          wI = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: gI,
            signal: rI
          };
        let MI;
        try {
          const II = JI.byteLength <= pI.e ? await pI.h.fetch(this.relay.url, wI, gI.size, iI) : await fetch(this.relay.url, wI);
          if (!II.ok) throw new Error(`HTTP ${II.status}`);
          if (MI = await II.json(), "refused" !== MI.outcome && ("forwarded" !== MI.outcome || !Number.isInteger(MI.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(MI)}`)
        } catch (uI) {
          if (!0 === (null === EI || void 0 === EI ? void 0 : EI.aborted)) throw uI;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", uI), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === MI.outcome ? (console.info(`Session replay's part joiner refused to relay (${MI.reason}); uploading straight to storage.`), this.refused = !0, null) : MI.status
      }
      beacon(II, JI, iI, pI) {
        if (this.goesDirect(JI, iI)) return null;
        const rI = mI({
          token: this.token,
          contentType: iI,
          target: II
        }, JI);
        return pI.sendUploadBeacon(this.relay.url, rI, rI.size)
      }
      goesDirect(II, JI) {
        return this.refused || this.nowMs() < this.skipUntilMs || II.byteLength > this.relay.maxBytes || "video/mp4" === JI
      }
    }

    function gI(II) {
      return void 0 === (null === II || void 0 === II ? void 0 : II.relay) ? null : new EI(II.token, II.relay)
    }
    class wI {
      constructor() {
        this.relays = new Map
      }
      for (II) {
        let JI = this.relays.get(II.recordingId);
        return void 0 === JI && (JI = gI(II.partJoiner), this.relays.set(II.recordingId, JI)), JI
      }
    }
  },
  42907: (II, JI, iI) => {
    iI.d(JI, {
      e: () => PI,
      g: () => eI,
      i: () => wI
    });
    var pI = iI(42882),
      rI = iI(1592),
      mI = iI(42898);
    const EI = 1024;

    function gI(II) {
      return 6e4 + Math.ceil(II / 16384 * 1e3)
    }

    function wI(II, JI, iI) {
      const rI = new FormData;
      let mI = JI.byteLength + EI;
      for (const [EI, gI] of Object.entries(II.fields)) rI.append(EI, gI), mI += (0, pI.k)(EI) + (0, pI.k)(gI);
      return rI.append("file", new Blob([JI], {
        type: iI
      })), {
        form: rI,
        byteLength: mI
      }
    }

    function MI(II, JI, iI) {
      return new mI.c(`Segment ${II} failed with ${JI}${null===iI?"":` (${iI})`}`, JI, iI)
    }

    function uI(II) {
      if (II < 200 || II > 299) throw MI("POST", II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function xI(II, JI) {
      if ((II < 200 || II > 299) && (!JI || 412 !== II)) throw MI("PUT", II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function kI(II) {
      var JI, iI;
      if (II.ok) return null;
      let pI;
      try {
        pI = await II.text()
      } catch (rI) {
        return console.warn("Session replay couldn't read storage's error answer", rI), null
      }
      return null !== (JI = null === (iI = /<Code>([^<]+)<\/Code>/.exec(pI)) || void 0 === iI ? void 0 : iI[1]) && void 0 !== JI ? JI : null
    }
    class eI {
      constructor(II) {
        var JI;
        let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = II, this.deadline = void 0, this.relay = void 0, this.deadline = iI.deadline, this.relay = null !== (JI = iI.relay) && void 0 !== JI ? JI : null
      }
      requestPutUrl(II) {
        return this.presign(II)
      }
      requestPostTargets(II) {
        return this.presign(II)
      }
      async presign(II) {
        const JI = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(II),
          signal: this.signal(6e4)
        });
        if (!JI.ok) throw new mI.c(`Segment presign failed with ${JI.status}`, JI.status);
        return await JI.json()
      }
      async put(II, JI, iI, rI) {
        const mI = await this.sendThroughRelay({
          method: "PUT",
          url: II,
          ifNoneMatch: rI
        }, JI, iI);
        if (null !== mI) return void xI(mI, rI);
        const EI = {
            method: "PUT",
            headers: {
              "Content-Type": iI,
              ...rI ? {
                "If-None-Match": "*"
              } : {}
            },
            body: JI,
            signal: this.signal(gI(JI.byteLength))
          },
          wI = JI.byteLength <= pI.e ? await pI.h.fetch(II, EI, JI.byteLength, iI) : await fetch(II, EI);
        xI(wI.status, rI, await kI(wI))
      }
      async post(II, JI, iI) {
        const rI = await this.sendThroughRelay({
          method: "POST",
          url: II.url,
          fields: II.fields
        }, JI, iI);
        if (null !== rI) return void uI(rI);
        const {
          form: mI,
          byteLength: EI
        } = wI(II, JI, iI), MI = {
          method: "POST",
          body: mI,
          signal: this.signal(gI(EI))
        }, xI = EI <= pI.e ? await pI.h.fetch(II.url, MI, EI, iI) : await fetch(II.url, MI);
        uI(xI.status, await kI(xI))
      }
      async sendThroughRelay(II, JI, iI) {
        return null === this.relay ? null : await this.relay.send(II, JI, iI, this.signal(gI(JI.byteLength)), this.deadline)
      }
      signal(II) {
        const JI = (0, rI.v)(II);
        return void 0 === this.deadline ? JI : (0, rI.n)([this.deadline, JI])
      }
    }
    class PI {
      async requestPutUrl(II) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(II) {
        return {
          targets: Array.from({
            length: II.parts.count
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
  42857: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(41562),
      rI = iI.n(pI);

    function mI() {
      return rI()('(()=>{var II={12:(II,JI,iI)=>{function pI(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function rI(II){return II instanceof Uint8Array&&(!pI()||!Buffer.isBuffer(II))}function mI(II){return II instanceof ArrayBuffer}function EI(II){return!!pI()&&Buffer.isBuffer(II)}var gI=iI(21).c,wI=iI(28).e,MI="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";JI.c=function(II){if(!rI(II)&&!mI(II)&&!EI(II))throw new TypeError(MI);var JI=!1,iI=!1;rI(II)?JI=!0:mI(II)&&(iI=!0,II=new Uint8Array(II));var pI,gI,uI,xI=new wI(II),kI=xI.maxCompressedLength();if(JI?(pI=new Uint8Array(kI),uI=xI.compressToBuffer(pI)):iI?(pI=new ArrayBuffer(kI),gI=new Uint8Array(pI),uI=xI.compressToBuffer(gI)):(pI=Buffer.alloc(kI),uI=xI.compressToBuffer(pI)),!pI.slice){var eI=new Uint8Array(Array.prototype.slice.call(pI,0,uI));if(JI)return eI;if(iI)return eI.buffer;throw new Error("Not implemented")}return pI.slice(0,uI)}},28:(II,JI)=>{var iI=new Array(15);function pI(II,JI){return 506832829*II>>>JI}function rI(II,JI){return II[JI]+(II[JI+1]<<8)+(II[JI+2]<<16)+(II[JI+3]<<24)}function mI(II,JI,iI){return II[JI]===II[iI]&&II[JI+1]===II[iI+1]&&II[JI+2]===II[iI+2]&&II[JI+3]===II[iI+3]}function EI(II,JI,iI,pI,rI){return iI<=60?(pI[rI]=iI-1<<2,rI+=1):iI<256?(pI[rI]=240,pI[rI+1]=iI-1,rI+=2):(pI[rI]=244,pI[rI+1]=iI-1&255,pI[rI+2]=iI-1>>>8,rI+=3),function(II,JI,iI,pI,rI){var mI;for(mI=0;mI<rI;mI++)iI[pI+mI]=II[JI+mI]}(II,JI,pI,rI,iI),rI+iI}function gI(II,JI,iI,pI){return pI<12&&iI<2048?(II[JI]=1+(pI-4<<2)+(iI>>>8<<5),II[JI+1]=255&iI,JI+2):(II[JI]=2+(pI-1<<2),II[JI+1]=255&iI,II[JI+2]=iI>>>8,JI+3)}function wI(II,JI,iI,pI){for(;pI>=68;)JI=gI(II,JI,iI,64),pI-=64;return pI>64&&(JI=gI(II,JI,iI,60),pI-=60),gI(II,JI,iI,pI)}function MI(II,JI,gI,MI,uI){for(var xI=1;1<<xI<=gI&&xI<=14;)xI+=1;var kI=32-(xI-=1);"undefined"===typeof iI[xI]&&(iI[xI]=new Uint16Array(1<<xI));var eI,PI=iI[xI];for(eI=0;eI<PI.length;eI++)PI[eI]=0;var DI,LI,XI,HI,qI,hI,ZI,KI,yI,cI,nI=JI+gI,CI=JI,FI=JI,NI=!0;if(gI>=15)for(DI=nI-15,XI=pI(rI(II,JI+=1),kI);NI;){hI=32,HI=JI;do{if(LI=XI,ZI=hI>>>5,hI+=1,HI=(JI=HI)+ZI,JI>DI){NI=!1;break}XI=pI(rI(II,HI),kI),qI=CI+PI[LI],PI[LI]=JI-CI}while(!mI(II,JI,qI));if(!NI)break;uI=EI(II,FI,JI-FI,MI,uI);do{for(KI=JI,yI=4;JI+yI<nI&&II[JI+yI]===II[qI+yI];)yI+=1;if(JI+=yI,uI=wI(MI,uI,KI-qI,yI),FI=JI,JI>=DI){NI=!1;break}PI[pI(rI(II,JI-1),kI)]=JI-1-CI,qI=CI+PI[cI=pI(rI(II,JI),kI)],PI[cI]=JI-CI}while(mI(II,JI,qI));if(!NI)break;XI=pI(rI(II,JI+=1),kI)}return FI<nI&&(uI=EI(II,FI,nI-FI,MI,uI)),uI}function uI(II){this.array=II}uI.prototype.maxCompressedLength=function(){var II=this.array.length;return 32+II+Math.floor(II/6)},uI.prototype.compressToBuffer=function(II){var JI,iI=this.array,pI=iI.length,rI=0,mI=0;for(mI=function(II,JI,iI){do{JI[iI]=127&II,(II>>>=7)>0&&(JI[iI]+=128),iI+=1}while(II>0);return iI}(pI,II,mI);rI<pI;)mI=MI(iI,rI,JI=Math.min(pI-rI,65536),II,mI),rI+=JI;return mI},JI.e=uI},21:(II,JI)=>{var iI=[0,255,65535,16777215,4294967295];function pI(II,JI,iI,pI,rI){var mI;for(mI=0;mI<rI;mI++)iI[pI+mI]=II[JI+mI]}function rI(II,JI,iI,pI){var rI;for(rI=0;rI<pI;rI++)II[JI+rI]=II[JI-iI+rI]}function mI(II){this.array=II,this.pos=0}mI.prototype.readUncompressedLength=function(){for(var II,JI,iI=0,pI=0;pI<32&&this.pos<this.array.length;){if(II=this.array[this.pos],this.pos+=1,(JI=127&II)<<pI>>>pI!==JI)return-1;if(iI|=JI<<pI,II<128)return iI;pI+=7}return-1},mI.prototype.uncompressToBuffer=function(II){for(var JI,mI,EI,gI,wI=this.array,MI=wI.length,uI=this.pos,xI=0;uI<wI.length;)if(JI=wI[uI],uI+=1,0===(3&JI)){if((mI=1+(JI>>>2))>60){if(uI+3>=MI)return!1;EI=mI-60,mI=1+((mI=wI[uI]+(wI[uI+1]<<8)+(wI[uI+2]<<16)+(wI[uI+3]<<24))&iI[EI]),uI+=EI}if(uI+mI>MI)return!1;pI(wI,uI,II,xI,mI),uI+=mI,xI+=mI}else{switch(3&JI){case 1:mI=4+(JI>>>2&7),gI=wI[uI]+(JI>>>5<<8),uI+=1;break;case 2:if(uI+1>=MI)return!1;mI=1+(JI>>>2),gI=wI[uI]+(wI[uI+1]<<8),uI+=2;break;case 3:if(uI+3>=MI)return!1;mI=1+(JI>>>2),gI=wI[uI]+(wI[uI+1]<<8)+(wI[uI+2]<<16)+(wI[uI+3]<<24),uI+=4}if(0===gI||gI>xI)return!1;rI(II,xI,gI,mI),xI+=mI}return!0},JI.c=mI}},JI={};var iI=function iI(pI){var rI=JI[pI];if(void 0!==rI)return rI.exports;var mI=JI[pI]={exports:{}};return II[pI](mI,mI.exports,iI),mI.exports}(12);function pI(II){const JI=(new TextEncoder).encode(II);return{bytes:(0,iI.c)(JI),inflatedBytes:JI.byteLength}}const rI=self;self.onmessage=II=>{const{id:JI,text:iI}=II.data,mI={id:JI,...pI(iI)};rI.postMessage(mI,[mI.bytes.buffer])}})();', "Worker", void 0, iI.p + "replayDomChunk.worker.37b0a6d9.worker.js")
    }
    class EI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = II, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(II) {
        return new Promise(((JI, iI) => {
          var pI;
          const rI = null !== (pI = this.worker) && void 0 !== pI ? pI : this.start();
          if (null === rI) return void iI(this.failure);
          const mI = this.nextId++;
          this.waiting.set(mI, {
            resolve: JI,
            reject: iI
          });
          const EI = {
            id: mI,
            text: II
          };
          rI.postMessage(EI), this.watchdog ??= this.startWatchdog()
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
          this.worker = new mI
        } catch (II) {
          return this.broke(`didn't start: ${String(II)}`), null
        }
        return this.worker.onmessage = II => {
          const {
            id: JI,
            bytes: iI,
            inflatedBytes: pI
          } = II.data, rI = this.waiting.get(JI);
          this.waiting.delete(JI), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === rI || void 0 === rI || rI.resolve({
            bytes: iI,
            inflatedBytes: pI
          })
        }, this.worker.onerror = II => {
          this.broke(II.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const II = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - II > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(II) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${II}`), this.fail(new Error(`page recording worker failed: ${II}`))
      }
      fail(II) {
        var JI;
        this.failure ??= II, this.stopWatchdog(), null === (JI = this.worker) || void 0 === JI || JI.terminate(), this.worker = null;
        for (const {
            reject: iI
          }
          of this.waiting.values()) iI(II);
        this.waiting.clear()
      }
    }
  },
  42838: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI
    });
    var pI = iI(42842);

    function rI(II) {
      const JI = (new TextEncoder).encode(II);
      return {
        bytes: (0, pI.e)(JI),
        inflatedBytes: JI.byteLength
      }
    }
  },
  42865: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI
    });
    const pI = 20;
    let rI = Date.now() - performance.now();

    function mI() {
      const II = performance.now(),
        JI = Date.now();
      return Math.abs(JI - (II + rI)) > pI && (rI = JI - II), II + rI
    }
  },
  42869: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI
    });
    var pI = iI(42872),
      rI = iI(42876),
      mI = iI(1574);

    function EI() {
      return {
        segmentUploadUrl: `${mI.clientSideServerUrls.indexUrl}${pI.p}`,
        manifestUrl: `${mI.clientSideServerUrls.indexUrl}${pI.k}`,
        timeline: {
          url: `${mI.clientSideServerUrls.indexUrl}${rI.l}`,
          maxEvents: rI.d,
          maxBodyBytes: rI.c
        }
      }
    }
  },
  42882: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI,
      h: () => EI,
      k: () => mI
    });
    var pI = iI(2311);
    const rI = 32768;

    function mI(II) {
      return (new TextEncoder).encode(II).byteLength
    }
    const EI = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(II, JI, iI, rI, mI) {
        if (this.inFlightBytes + iI > 49152) return await fetch(II, JI);
        this.inFlightBytes += iI, this.countLabel(rI, 1), null === mI || void 0 === mI || mI(!0);
        const EI = () => {
          this.inFlightBytes -= iI, this.countLabel(rI, -1)
        };
        let gI;
        try {
          gI = await fetch(II, {
            ...JI,
            keepalive: !0
          })
        } catch (MI) {
          var wI;
          if (EI(), null !== (wI = JI.signal) && void 0 !== wI && wI.aborted || (0, pI.b)()) throw MI;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", MI), null === mI || void 0 === mI || mI(!1), await fetch(II, JI)
        }
        return EI(), gI
      }
      isInFlight(II) {
        var JI;
        return (null !== (JI = this.inFlightLabels.get(II)) && void 0 !== JI ? JI : 0) > 0
      }
      sendBeacon(II, JI) {
        const iI = mI(JI);
        return !(this.inFlightBytes + iI > 57344) && this.beaconSent(navigator.sendBeacon(II, new Blob([JI], {
          type: "text/plain"
        })), iI)
      }
      sendUploadBeacon(II, JI, iI) {
        return !(this.inFlightBytes + iI > 40960) && this.beaconSent(navigator.sendBeacon(II, JI), iI)
      }
      countLabel(II, JI) {
        var iI;
        void 0 !== II && this.inFlightLabels.set(II, (null !== (iI = this.inFlightLabels.get(II)) && void 0 !== iI ? iI : 0) + JI)
      }
      beaconSent(II, JI) {
        return II && (this.inFlightBytes += JI, setTimeout((() => {
          this.inFlightBytes -= JI
        }), 1e4)), II
      }
    }
  },
  42884: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI
    });
    var pI = iI(42882),
      rI = iI(1592);
    const mI = 6e4;
    async function EI(II, JI) {
      const iI = JSON.stringify(JI);
      try {
        const JI = await pI.h.fetch(II, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: iI,
          signal: (0, rI.v)(mI)
        }, (0, pI.k)(iI));
        return await async function(II) {
          if (!II.ok) return 413 === II.status ? "refused" : "retryLater";
          const JI = await II.json();
          return "rejected" in JI ? (console.warn(`Session replay manifest refused: ${JI.reason}`), JI.retryable ? "retryLater" : "refused") : "uploaded"
        }(JI)
      } catch (EI) {
        return console.warn("Session replay manifest upload failed.", EI), "retryLater"
      }
    }
  },
  42887: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      h: () => wI
    });
    var pI = iI(42882);
    const rI = 16384,
      mI = 100,
      EI = (0, pI.k)(',"domSegments":[]');

    function gI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rI;
      const {
        domSegments: gI,
        ...wI
      } = II.manifest, MI = () => ({
        ...II,
        manifest: {
          ...wI,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), uI = (0, pI.k)(JSON.stringify(MI())), xI = [];
      let kI = {
          request: MI(),
          items: []
        },
        eI = uI;
      const PI = (II, JI) => {
          var iI;
          return "domSegments" === JI ? null !== (iI = II.manifest.domSegments) && void 0 !== iI ? iI : [] : "creatorGrants" === JI ? II.creatorGrants : II.manifest[JI]
        },
        DI = (II, JI, iI) => iI + (II.length > 0 ? 1 : "domSegments" === JI.list ? EI : 0);
      for (const rI of JI) {
        const II = (0, pI.k)(JSON.stringify(rI.value));
        let JI = PI(kI.request, rI.list);
        kI.items.length > 0 && (eI + DI(JI, rI, II) > iI || JI.length >= mI) && (xI.push(kI), kI = {
          request: MI(),
          items: []
        }, eI = uI, JI = PI(kI.request, rI.list)), eI += DI(JI, rI, II), "domSegments" === rI.list && (kI.request.manifest.domSegments = JI), JI.push(rI.value), kI.items.push(rI)
      }
      return xI.push(kI), xI
    }

    function wI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rI;
      return gI(II, function(II) {
        var JI;
        return [...II.creatorGrants.map((II => ({
          list: "creatorGrants",
          value: II
        }))), ...II.manifest.games.map((II => ({
          list: "games",
          value: II
        }))), ...II.manifest.videoSegments.map((II => ({
          list: "videoSegments",
          value: II
        }))), ...II.manifest.telemetrySegments.map((II => ({
          list: "telemetrySegments",
          value: II
        }))), ...(null !== (JI = II.manifest.domSegments) && void 0 !== JI ? JI : []).map((II => ({
          list: "domSegments",
          value: II
        })))]
      }(II), JI).map((II => {
        let {
          request: JI
        } = II;
        return JI
      }))
    }
  },
  42898: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI
    });
    class pI extends Error {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(II), this.status = JI, this.storageCode = iI
      }
    }
  },
  42876: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      d: () => mI,
      g: () => EI,
      i: () => gI,
      l: () => pI
    });
    const pI = "/index/replay/timeline",
      rI = 102400,
      mI = 100,
      EI = 64,
      gI = 32768
  },
  42872: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      g: () => wI,
      k: () => rI,
      o: () => mI,
      p: () => pI,
      s: () => EI
    });
    const pI = "/index/replay/segment-upload-url",
      rI = "/index/replay/manifest";
    const mI = 65536;

    function EI(II) {
      return {
        count: Math.ceil(II.segmentDurationMs / II.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * II.bitrate / 8 * (II.partDurationMs / 1e3)) + 32768
      }
    }
    const gI = 24576,
      wI = (Math.ceil(gI / 3), 432e5)
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);