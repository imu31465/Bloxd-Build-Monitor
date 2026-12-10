export const id = 322;
export const ids = [322];
export const modules = {
  44311: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => FN
    });
    var tN = eN(6729);
    const ON = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function VN(NN) {
      return new Promise(((nN, eN) => {
        NN.onsuccess = () => {
          nN(NN.result)
        }, NN.onerror = () => {
          eN(NN.error)
        }
      }))
    }

    function uN(NN) {
      return new Promise(((nN, eN) => {
        NN.oncomplete = () => {
          nN()
        }, NN.onerror = () => {
          eN(NN.error)
        }, NN.onabort = () => {
          var nN;
          eN(null !== (nN = NN.error) && void 0 !== nN ? nN : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function KN(NN) {
      return IDBKeyRange.bound([NN], [NN, []])
    }

    function HN(NN, nN) {
      return IDBKeyRange.bound([NN, nN], [NN, nN, []])
    }
    class FN {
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
      putRecording(NN) {
        this.write(["recordings"], (nN => {
          nN.objectStore("recordings").put(NN)
        }))
      }
      putVideoSequence(NN, nN, eN) {
        this.write(["recordings", "videoSequences"], (tN => {
          tN.objectStore("recordings").put(NN), tN.objectStore("videoSequences").put({
            recordingId: NN.recordingId,
            segmentId: nN,
            sequence: eN
          })
        }))
      }
      appendVideo(NN, nN) {
        this.write(["videoHeaders", "videoChunks"], (eN => {
          eN.objectStore("videoHeaders").put(NN);
          const tN = eN.objectStore("videoChunks");
          for (const NN of nN) tN.put(NN)
        }))
      }
      putVideoProgress(NN, nN) {
        this.write(["videoProgress", "videoChunks"], (eN => {
          if (eN.objectStore("videoProgress").put(NN), nN > 0) {
            const {
              recordingId: tN,
              segmentId: ON
            } = NN;
            eN.objectStore("videoChunks").delete(IDBKeyRange.bound([tN, ON, 0], [tN, ON, nN], !1, !0))
          }
        }))
      }
      removeVideoChunks(NN, nN) {
        this.write(["videoChunks"], (eN => {
          eN.objectStore("videoChunks").delete(HN(NN, nN))
        }))
      }
      removeVideo(NN, nN) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (eN => {
          eN.objectStore("videoHeaders").delete([NN, nN]), eN.objectStore("videoChunks").delete(HN(NN, nN)), eN.objectStore("videoSequences").delete([NN, nN]), eN.objectStore("videoProgress").delete([NN, nN])
        }))
      }
      putTelemetry(NN) {
        this.write(["telemetry"], (nN => {
          nN.objectStore("telemetry").put(NN)
        }))
      }
      removeTelemetry(NN, nN) {
        this.write(["telemetry"], (eN => {
          eN.objectStore("telemetry").delete([NN, nN])
        }))
      }
      putDom(NN) {
        this.write(["dom"], (nN => {
          nN.objectStore("dom").put(NN)
        }))
      }
      queueDom(NN, nN, eN) {
        this.write(["recordings", "dom", "domTail"], (tN => {
          tN.objectStore("recordings").put(NN), tN.objectStore("dom").put(nN), tN.objectStore("domTail").delete(HN(nN.recordingId, eN))
        }), (tN => {
          console.warn(`Session replay couldn't journal page recording chunk ${nN.sequence}; a closing tab may lose it.`, tN), this.write(["recordings", "domTail"], (tN => {
            tN.objectStore("recordings").put(NN), tN.objectStore("domTail").delete(HN(nN.recordingId, eN))
          }))
        }))
      }
      putDomTail(NN) {
        this.tailRecordings.add(NN.recordingId), this.write(["domTail"], (nN => {
          nN.objectStore("domTail").put(NN)
        }))
      }
      removeDomTail(NN, nN) {
        this.write(["domTail"], (eN => {
          eN.objectStore("domTail").delete(HN(NN, nN))
        }))
      }
      removeDom(NN, nN) {
        this.write(["dom"], (eN => {
          eN.objectStore("dom").delete([NN, nN])
        }))
      }
      putTimeline(NN) {
        this.write(["timeline"], (nN => {
          nN.objectStore("timeline").put(NN)
        }))
      }
      removeTimeline(NN, nN) {
        0 !== nN.length && this.write(["timeline"], (eN => {
          const tN = eN.objectStore("timeline");
          for (const ON of nN) tN.delete([NN, ON])
        }))
      }
      async listRecordings() {
        const NN = await this.open();
        return await VN(NN.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(NN) {
        const nN = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          eN = KN(NN.recordingId),
          tN = NN => VN(nN.objectStore(NN).getAll(eN)),
          [ON, uN, HN, FN, fN, rN, dN, LN] = await Promise.all([tN("videoHeaders"), tN("videoChunks"), tN("videoSequences"), tN("videoProgress"), tN("telemetry"), tN("dom"), tN("domTail"), tN("timeline")]);
        return {
          recording: NN,
          telemetry: fN,
          dom: rN,
          domTails: dN,
          timeline: LN,
          video: ON.map((NN => {
            var nN, eN, tN;
            return {
              header: NN,
              sequence: null !== (nN = null === (eN = HN.find((nN => nN.segmentId === NN.segmentId))) || void 0 === eN ? void 0 : eN.sequence) && void 0 !== nN ? nN : null,
              progress: null !== (tN = FN.find((nN => nN.segmentId === NN.segmentId))) && void 0 !== tN ? tN : null,
              chunks: uN.filter((nN => nN.segmentId === NN.segmentId))
            }
          }))
        }
      }
      async deleteRecording(NN) {
        const nN = (await this.open()).transaction([...ON], "readwrite");
        nN.objectStore("recordings").delete(NN);
        for (const eN of ON.slice(1)) nN.objectStore(eN).delete(KN(NN));
        await uN(nN)
      }
      async forgetSent(NN, nN) {
        const eN = (await this.open()).transaction([...ON], "readwrite"),
          {
            recordingId: tN
          } = NN;
        eN.objectStore("recordings").put(NN);
        for (const ON of nN.videoSegmentIds) eN.objectStore("videoHeaders").delete([tN, ON]), eN.objectStore("videoChunks").delete(HN(tN, ON)), eN.objectStore("videoSequences").delete([tN, ON]), eN.objectStore("videoProgress").delete([tN, ON]);
        for (const ON of nN.telemetrySequences) eN.objectStore("telemetry").delete([tN, ON]);
        for (const ON of nN.domSequences) eN.objectStore("dom").delete([tN, ON]);
        for (const ON of nN.domTailChunks) eN.objectStore("domTail").delete(HN(tN, ON));
        for (const ON of nN.timelineUuids) eN.objectStore("timeline").delete([tN, ON]);
        await uN(eN)
      }
      write(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NN => {
          this.fail(NN)
        };
        if (this.failed) return;
        const tN = tN => {
          try {
            var ON;
            const VN = tN.transaction(NN, "readwrite");
            nN(VN), null === (ON = VN.commit) || void 0 === ON || ON.call(VN), uN(VN).catch(eN)
          } catch (VN) {
            eN(VN)
          }
        };
        null === this.db ? this.open().then(tN, (NN => {
          this.fail(NN)
        })) : tN(this.db)
      }
      fail(NN) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", NN), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const NN = NN => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", NN)
        };
        try {
          const nN = this.db.transaction(["domTail"], "readwrite");
          for (const NN of this.tailRecordings) nN.objectStore("domTail").delete(KN(NN));
          uN(nN).catch(NN)
        } catch (nN) {
          NN(nN)
        }
      }
      open() {
        return this.opening ??= new Promise(((NN, nN) => {
          const eN = indexedDB.open(tN.i, 5);
          eN.onupgradeneeded = NN => {
            const nN = eN.result;
            NN.oldVersion < 1 && (nN.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), nN.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), nN.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), nN.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), nN.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), NN.oldVersion < 2 && nN.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), NN.oldVersion < 3 && nN.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), NN.oldVersion < 4 && nN.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), nN.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let ON = !1;
          eN.onblocked = () => {
            ON = !0, nN(new Error("An older tab holds the upload journal at an earlier version"))
          }, eN.onsuccess = () => {
            ON ? eN.result.close() : (this.db = eN.result, this.db.onversionchange = () => {
              var NN;
              this.dropTails(), null === (NN = this.db) || void 0 === NN || NN.close(), this.db = null, this.opening = null
            }, NN(eN.result))
          }, eN.onerror = () => {
            nN(eN.error)
          }
        })), this.opening
      }
    }
  },
  44269: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN,
      i: () => VN,
      k: () => KN
    });
    var tN = eN(44252);
    const ON = new TextEncoder;

    function VN(NN, nN) {
      return new Blob([ON.encode(`${JSON.stringify(NN)}\n`), nN], {
        type: "text/plain"
      })
    }
    class uN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = NN, this.relay = nN, this.nowMs = eN, this.refused = !1, this.skipUntilMs = 0
      }
      async send(NN, nN, eN, ON, uN) {
        if (this.goesDirect(nN, eN)) return null;
        const KN = VN({
            token: this.token,
            contentType: eN,
            target: NN
          }, nN),
          HN = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: KN,
            signal: ON
          };
        let FN;
        try {
          const NN = nN.byteLength <= tN.d ? await tN.f.fetch(this.relay.url, HN, KN.size, eN) : await fetch(this.relay.url, HN);
          if (!NN.ok) throw new Error(`HTTP ${NN.status}`);
          if (FN = await NN.json(), "refused" !== FN.outcome && ("forwarded" !== FN.outcome || !Number.isInteger(FN.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(FN)}`)
        } catch (fN) {
          if (!0 === (null === uN || void 0 === uN ? void 0 : uN.aborted)) throw fN;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", fN), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === FN.outcome ? (console.info(`Session replay's part joiner refused to relay (${FN.reason}); uploading straight to storage.`), this.refused = !0, null) : FN.status
      }
      beacon(NN, nN, eN, tN) {
        if (this.goesDirect(nN, eN)) return null;
        const ON = VN({
          token: this.token,
          contentType: eN,
          target: NN
        }, nN);
        return tN.sendUploadBeacon(this.relay.url, ON, ON.size)
      }
      goesDirect(NN, nN) {
        return this.refused || this.nowMs() < this.skipUntilMs || NN.byteLength > this.relay.maxBytes || "video/mp4" === nN
      }
    }

    function KN(NN) {
      return void 0 === (null === NN || void 0 === NN ? void 0 : NN.relay) ? null : new uN(NN.token, NN.relay)
    }
    class HN {
      constructor() {
        this.relays = new Map
      }
      for (NN) {
        let nN = this.relays.get(NN.recordingId);
        return void 0 === nN && (nN = KN(NN.partJoiner), this.relays.set(NN.recordingId, nN)), nN
      }
    }
  },
  44287: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => BN,
      f: () => LN,
      i: () => HN
    });
    var tN = eN(44252),
      ON = eN(1459),
      VN = eN(44278);
    const uN = 1024;

    function KN(NN) {
      return 6e4 + Math.ceil(NN / 16384 * 1e3)
    }

    function HN(NN, nN, eN) {
      const ON = new FormData;
      let VN = nN.byteLength + uN;
      for (const [uN, KN] of Object.entries(NN.fields)) ON.append(uN, KN), VN += (0, tN.i)(uN) + (0, tN.i)(KN);
      return ON.append("file", new Blob([nN], {
        type: eN
      })), {
        form: ON,
        byteLength: VN
      }
    }

    function FN(NN, nN, eN) {
      return new VN.b(`Segment ${NN} failed with ${nN}${null===eN?"":` (${eN})`}`, nN, eN)
    }

    function fN(NN) {
      if (NN < 200 || NN > 299) throw FN("POST", NN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function rN(NN, nN) {
      if ((NN < 200 || NN > 299) && (!nN || 412 !== NN)) throw FN("PUT", NN, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function dN(NN) {
      var nN, eN;
      if (NN.ok) return null;
      let tN;
      try {
        tN = await NN.text()
      } catch (ON) {
        return console.warn("Session replay couldn't read storage's error answer", ON), null
      }
      return null !== (nN = null === (eN = /<Code>([^<]+)<\/Code>/.exec(tN)) || void 0 === eN ? void 0 : eN[1]) && void 0 !== nN ? nN : null
    }
    class LN {
      constructor(NN) {
        var nN;
        let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = NN, this.deadline = void 0, this.relay = void 0, this.deadline = eN.deadline, this.relay = null !== (nN = eN.relay) && void 0 !== nN ? nN : null
      }
      requestPutUrl(NN) {
        return this.presign(NN)
      }
      requestPostTargets(NN) {
        return this.presign(NN)
      }
      async presign(NN) {
        const nN = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(NN),
          signal: this.signal(6e4)
        });
        if (!nN.ok) throw new VN.b(`Segment presign failed with ${nN.status}`, nN.status);
        return await nN.json()
      }
      async put(NN, nN, eN, ON) {
        const VN = await this.sendThroughRelay({
          method: "PUT",
          url: NN,
          ifNoneMatch: ON
        }, nN, eN);
        if (null !== VN) return void rN(VN, ON);
        const uN = {
            method: "PUT",
            headers: {
              "Content-Type": eN,
              ...ON ? {
                "If-None-Match": "*"
              } : {}
            },
            body: nN,
            signal: this.signal(KN(nN.byteLength))
          },
          HN = nN.byteLength <= tN.d ? await tN.f.fetch(NN, uN, nN.byteLength, eN) : await fetch(NN, uN);
        rN(HN.status, ON, await dN(HN))
      }
      async post(NN, nN, eN) {
        const ON = await this.sendThroughRelay({
          method: "POST",
          url: NN.url,
          fields: NN.fields
        }, nN, eN);
        if (null !== ON) return void fN(ON);
        const {
          form: VN,
          byteLength: uN
        } = HN(NN, nN, eN), FN = {
          method: "POST",
          body: VN,
          signal: this.signal(KN(uN))
        }, rN = uN <= tN.d ? await tN.f.fetch(NN.url, FN, uN, eN) : await fetch(NN.url, FN);
        fN(rN.status, await dN(rN))
      }
      async sendThroughRelay(NN, nN, eN) {
        return null === this.relay ? null : await this.relay.send(NN, nN, eN, this.signal(KN(nN.byteLength)), this.deadline)
      }
      signal(NN) {
        const nN = (0, ON.x)(NN);
        return void 0 === this.deadline ? nN : (0, ON.n)([this.deadline, nN])
      }
    }
    class BN {
      async requestPutUrl(NN) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(NN) {
        return {
          targets: Array.from({
            length: NN.parts.count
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
  44232: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN
    });
    var tN = eN(39628),
      ON = eN.n(tN);

    function VN() {
      return ON()('(()=>{var NN={13:(NN,nN,eN)=>{function tN(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function ON(NN){return NN instanceof Uint8Array&&(!tN()||!Buffer.isBuffer(NN))}function VN(NN){return NN instanceof ArrayBuffer}function uN(NN){return!!tN()&&Buffer.isBuffer(NN)}var KN=eN(15).c,HN=eN(23).d,FN="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";nN.e=function(NN){if(!ON(NN)&&!VN(NN)&&!uN(NN))throw new TypeError(FN);var nN=!1,eN=!1;ON(NN)?nN=!0:VN(NN)&&(eN=!0,NN=new Uint8Array(NN));var tN,KN,fN,rN=new HN(NN),dN=rN.maxCompressedLength();if(nN?(tN=new Uint8Array(dN),fN=rN.compressToBuffer(tN)):eN?(tN=new ArrayBuffer(dN),KN=new Uint8Array(tN),fN=rN.compressToBuffer(KN)):(tN=Buffer.alloc(dN),fN=rN.compressToBuffer(tN)),!tN.slice){var LN=new Uint8Array(Array.prototype.slice.call(tN,0,fN));if(nN)return LN;if(eN)return LN.buffer;throw new Error("Not implemented")}return tN.slice(0,fN)}},23:(NN,nN)=>{var eN=new Array(15);function tN(NN,nN){return 506832829*NN>>>nN}function ON(NN,nN){return NN[nN]+(NN[nN+1]<<8)+(NN[nN+2]<<16)+(NN[nN+3]<<24)}function VN(NN,nN,eN){return NN[nN]===NN[eN]&&NN[nN+1]===NN[eN+1]&&NN[nN+2]===NN[eN+2]&&NN[nN+3]===NN[eN+3]}function uN(NN,nN,eN,tN,ON){return eN<=60?(tN[ON]=eN-1<<2,ON+=1):eN<256?(tN[ON]=240,tN[ON+1]=eN-1,ON+=2):(tN[ON]=244,tN[ON+1]=eN-1&255,tN[ON+2]=eN-1>>>8,ON+=3),function(NN,nN,eN,tN,ON){var VN;for(VN=0;VN<ON;VN++)eN[tN+VN]=NN[nN+VN]}(NN,nN,tN,ON,eN),ON+eN}function KN(NN,nN,eN,tN){return tN<12&&eN<2048?(NN[nN]=1+(tN-4<<2)+(eN>>>8<<5),NN[nN+1]=255&eN,nN+2):(NN[nN]=2+(tN-1<<2),NN[nN+1]=255&eN,NN[nN+2]=eN>>>8,nN+3)}function HN(NN,nN,eN,tN){for(;tN>=68;)nN=KN(NN,nN,eN,64),tN-=64;return tN>64&&(nN=KN(NN,nN,eN,60),tN-=60),KN(NN,nN,eN,tN)}function FN(NN,nN,KN,FN,fN){for(var rN=1;1<<rN<=KN&&rN<=14;)rN+=1;var dN=32-(rN-=1);"undefined"===typeof eN[rN]&&(eN[rN]=new Uint16Array(1<<rN));var LN,BN=eN[rN];for(LN=0;LN<BN.length;LN++)BN[LN]=0;var jN,TN,hN,RN,XN,YN,gN,JN,iN,wN,ZN=nN+KN,bN=nN,GN=nN,sN=!0;if(KN>=15)for(jN=ZN-15,hN=tN(ON(NN,nN+=1),dN);sN;){YN=32,RN=nN;do{if(TN=hN,gN=YN>>>5,YN+=1,RN=(nN=RN)+gN,nN>jN){sN=!1;break}hN=tN(ON(NN,RN),dN),XN=bN+BN[TN],BN[TN]=nN-bN}while(!VN(NN,nN,XN));if(!sN)break;fN=uN(NN,GN,nN-GN,FN,fN);do{for(JN=nN,iN=4;nN+iN<ZN&&NN[nN+iN]===NN[XN+iN];)iN+=1;if(nN+=iN,fN=HN(FN,fN,JN-XN,iN),GN=nN,nN>=jN){sN=!1;break}BN[tN(ON(NN,nN-1),dN)]=nN-1-bN,XN=bN+BN[wN=tN(ON(NN,nN),dN)],BN[wN]=nN-bN}while(VN(NN,nN,XN));if(!sN)break;hN=tN(ON(NN,nN+=1),dN)}return GN<ZN&&(fN=uN(NN,GN,ZN-GN,FN,fN)),fN}function fN(NN){this.array=NN}fN.prototype.maxCompressedLength=function(){var NN=this.array.length;return 32+NN+Math.floor(NN/6)},fN.prototype.compressToBuffer=function(NN){var nN,eN=this.array,tN=eN.length,ON=0,VN=0;for(VN=function(NN,nN,eN){do{nN[eN]=127&NN,(NN>>>=7)>0&&(nN[eN]+=128),eN+=1}while(NN>0);return eN}(tN,NN,VN);ON<tN;)VN=FN(eN,ON,nN=Math.min(tN-ON,65536),NN,VN),ON+=nN;return VN},nN.d=fN},15:(NN,nN)=>{var eN=[0,255,65535,16777215,4294967295];function tN(NN,nN,eN,tN,ON){var VN;for(VN=0;VN<ON;VN++)eN[tN+VN]=NN[nN+VN]}function ON(NN,nN,eN,tN){var ON;for(ON=0;ON<tN;ON++)NN[nN+ON]=NN[nN-eN+ON]}function VN(NN){this.array=NN,this.pos=0}VN.prototype.readUncompressedLength=function(){for(var NN,nN,eN=0,tN=0;tN<32&&this.pos<this.array.length;){if(NN=this.array[this.pos],this.pos+=1,(nN=127&NN)<<tN>>>tN!==nN)return-1;if(eN|=nN<<tN,NN<128)return eN;tN+=7}return-1},VN.prototype.uncompressToBuffer=function(NN){for(var nN,VN,uN,KN,HN=this.array,FN=HN.length,fN=this.pos,rN=0;fN<HN.length;)if(nN=HN[fN],fN+=1,0===(3&nN)){if((VN=1+(nN>>>2))>60){if(fN+3>=FN)return!1;uN=VN-60,VN=1+((VN=HN[fN]+(HN[fN+1]<<8)+(HN[fN+2]<<16)+(HN[fN+3]<<24))&eN[uN]),fN+=uN}if(fN+VN>FN)return!1;tN(HN,fN,NN,rN,VN),fN+=VN,rN+=VN}else{switch(3&nN){case 1:VN=4+(nN>>>2&7),KN=HN[fN]+(nN>>>5<<8),fN+=1;break;case 2:if(fN+1>=FN)return!1;VN=1+(nN>>>2),KN=HN[fN]+(HN[fN+1]<<8),fN+=2;break;case 3:if(fN+3>=FN)return!1;VN=1+(nN>>>2),KN=HN[fN]+(HN[fN+1]<<8)+(HN[fN+2]<<16)+(HN[fN+3]<<24),fN+=4}if(0===KN||KN>rN)return!1;ON(NN,rN,KN,VN),rN+=VN}return!0},nN.c=VN}},nN={};var eN=function eN(tN){var ON=nN[tN];if(void 0!==ON)return ON.exports;var VN=nN[tN]={exports:{}};return NN[tN](VN,VN.exports,eN),VN.exports}(13);function tN(NN){const nN=(new TextEncoder).encode(NN);return{bytes:(0,eN.e)(nN),inflatedBytes:nN.byteLength}}const ON=self;self.onmessage=NN=>{const{id:nN,text:eN}=NN.data,VN={id:nN,...tN(eN)};ON.postMessage(VN,[VN.bytes.buffer])}})();', "Worker", void 0, eN.p + "replayDomChunk.worker.91322f62.worker.js")
    }
    class uN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = NN, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(NN) {
        return new Promise(((nN, eN) => {
          var tN;
          const ON = null !== (tN = this.worker) && void 0 !== tN ? tN : this.start();
          if (null === ON) return void eN(this.failure);
          const VN = this.nextId++;
          this.waiting.set(VN, {
            resolve: nN,
            reject: eN
          });
          const uN = {
            id: VN,
            text: NN
          };
          ON.postMessage(uN), this.watchdog ??= this.startWatchdog()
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
          this.worker = new VN
        } catch (NN) {
          return this.broke(`didn't start: ${String(NN)}`), null
        }
        return this.worker.onmessage = NN => {
          const {
            id: nN,
            bytes: eN,
            inflatedBytes: tN
          } = NN.data, ON = this.waiting.get(nN);
          this.waiting.delete(nN), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === ON || void 0 === ON || ON.resolve({
            bytes: eN,
            inflatedBytes: tN
          })
        }, this.worker.onerror = NN => {
          this.broke(NN.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const NN = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - NN > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(NN) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${NN}`), this.fail(new Error(`page recording worker failed: ${NN}`))
      }
      fail(NN) {
        var nN;
        this.failure ??= NN, this.stopWatchdog(), null === (nN = this.worker) || void 0 === nN || nN.terminate(), this.worker = null;
        for (const {
            reject: eN
          }
          of this.waiting.values()) eN(NN);
        this.waiting.clear()
      }
    }
  },
  44212: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON
    });
    var tN = eN(44217);

    function ON(NN) {
      const nN = (new TextEncoder).encode(NN);
      return {
        bytes: (0, tN.b)(nN),
        inflatedBytes: nN.byteLength
      }
    }
  },
  44236: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    const tN = 20;
    let ON = Date.now() - performance.now();

    function VN() {
      const NN = performance.now(),
        nN = Date.now();
      return Math.abs(nN - (NN + ON)) > tN && (ON = nN - NN), NN + ON
    }
  },
  44238: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(44245),
      ON = eN(44250),
      VN = eN(1448);

    function uN() {
      return {
        segmentUploadUrl: `${VN.clientSideServerUrls.indexUrl}${tN.l}`,
        manifestUrl: `${VN.clientSideServerUrls.indexUrl}${tN.g}`,
        timeline: {
          url: `${VN.clientSideServerUrls.indexUrl}${ON.m}`,
          maxEvents: ON.e,
          maxBodyBytes: ON.d
        }
      }
    }
  },
  44252: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      f: () => uN,
      i: () => VN
    });
    var tN = eN(2061);
    const ON = 32768;

    function VN(NN) {
      return (new TextEncoder).encode(NN).byteLength
    }
    const uN = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(NN, nN, eN, ON, VN) {
        if (this.inFlightBytes + eN > 49152) return await fetch(NN, nN);
        this.inFlightBytes += eN, this.countLabel(ON, 1), null === VN || void 0 === VN || VN(!0);
        const uN = () => {
          this.inFlightBytes -= eN, this.countLabel(ON, -1)
        };
        let KN;
        try {
          KN = await fetch(NN, {
            ...nN,
            keepalive: !0
          })
        } catch (FN) {
          var HN;
          if (uN(), null !== (HN = nN.signal) && void 0 !== HN && HN.aborted || (0, tN.b)()) throw FN;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", FN), null === VN || void 0 === VN || VN(!1), await fetch(NN, nN)
        }
        return uN(), KN
      }
      isInFlight(NN) {
        var nN;
        return (null !== (nN = this.inFlightLabels.get(NN)) && void 0 !== nN ? nN : 0) > 0
      }
      sendBeacon(NN, nN) {
        const eN = VN(nN);
        return !(this.inFlightBytes + eN > 57344) && this.beaconSent(navigator.sendBeacon(NN, new Blob([nN], {
          type: "text/plain"
        })), eN)
      }
      sendUploadBeacon(NN, nN, eN) {
        return !(this.inFlightBytes + eN > 40960) && this.beaconSent(navigator.sendBeacon(NN, nN), eN)
      }
      countLabel(NN, nN) {
        var eN;
        void 0 !== NN && this.inFlightLabels.set(NN, (null !== (eN = this.inFlightLabels.get(NN)) && void 0 !== eN ? eN : 0) + nN)
      }
      beaconSent(NN, nN) {
        return NN && (this.inFlightBytes += nN, setTimeout((() => {
          this.inFlightBytes -= nN
        }), 1e4)), NN
      }
    }
  },
  44257: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(44252),
      ON = eN(1459);
    const VN = 6e4;
    async function uN(NN, nN) {
      const eN = JSON.stringify(nN);
      try {
        const nN = await tN.f.fetch(NN, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: eN,
          signal: (0, ON.x)(VN)
        }, (0, tN.i)(eN));
        return await async function(NN) {
          if (!NN.ok) return 413 === NN.status ? "refused" : "retryLater";
          const nN = await NN.json();
          return "rejected" in nN ? (console.warn(`Session replay manifest refused: ${nN.reason}`), nN.retryable ? "retryLater" : "refused") : "uploaded"
        }(nN)
      } catch (uN) {
        return console.warn("Session replay manifest upload failed.", uN), "retryLater"
      }
    }
  },
  44263: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      g: () => HN
    });
    var tN = eN(44252);
    const ON = 16384,
      VN = 100,
      uN = (0, tN.i)(',"domSegments":[]');

    function KN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ON;
      const {
        domSegments: KN,
        ...HN
      } = NN.manifest, FN = () => ({
        ...NN,
        manifest: {
          ...HN,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), fN = (0, tN.i)(JSON.stringify(FN())), rN = [];
      let dN = {
          request: FN(),
          items: []
        },
        LN = fN;
      const BN = (NN, nN) => {
          var eN;
          return "domSegments" === nN ? null !== (eN = NN.manifest.domSegments) && void 0 !== eN ? eN : [] : "creatorGrants" === nN ? NN.creatorGrants : NN.manifest[nN]
        },
        jN = (NN, nN, eN) => eN + (NN.length > 0 ? 1 : "domSegments" === nN.list ? uN : 0);
      for (const ON of nN) {
        const NN = (0, tN.i)(JSON.stringify(ON.value));
        let nN = BN(dN.request, ON.list);
        dN.items.length > 0 && (LN + jN(nN, ON, NN) > eN || nN.length >= VN) && (rN.push(dN), dN = {
          request: FN(),
          items: []
        }, LN = fN, nN = BN(dN.request, ON.list)), LN += jN(nN, ON, NN), "domSegments" === ON.list && (dN.request.manifest.domSegments = nN), nN.push(ON.value), dN.items.push(ON)
      }
      return rN.push(dN), rN
    }

    function HN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ON;
      return KN(NN, function(NN) {
        var nN;
        return [...NN.creatorGrants.map((NN => ({
          list: "creatorGrants",
          value: NN
        }))), ...NN.manifest.games.map((NN => ({
          list: "games",
          value: NN
        }))), ...NN.manifest.videoSegments.map((NN => ({
          list: "videoSegments",
          value: NN
        }))), ...NN.manifest.telemetrySegments.map((NN => ({
          list: "telemetrySegments",
          value: NN
        }))), ...(null !== (nN = NN.manifest.domSegments) && void 0 !== nN ? nN : []).map((NN => ({
          list: "domSegments",
          value: NN
        })))]
      }(NN), nN).map((NN => {
        let {
          request: nN
        } = NN;
        return nN
      }))
    }
  },
  44278: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    class tN extends Error {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(NN), this.status = nN, this.storageCode = eN
      }
    }
  },
  44250: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      e: () => VN,
      h: () => uN,
      j: () => KN,
      m: () => tN
    });
    const tN = "/index/replay/timeline",
      ON = 102400,
      VN = 100,
      uN = 64,
      KN = 32768
  },
  44245: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      f: () => HN,
      g: () => ON,
      k: () => VN,
      l: () => tN,
      o: () => uN
    });
    const tN = "/index/replay/segment-upload-url",
      ON = "/index/replay/manifest";
    const VN = 65536;

    function uN(NN) {
      return {
        count: Math.ceil(NN.segmentDurationMs / NN.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * NN.bitrate / 8 * (NN.partDurationMs / 1e3)) + 32768
      }
    }
    const KN = 24576,
      HN = (Math.ceil(KN / 3), 432e5)
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);