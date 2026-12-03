export const id = 309;
export const ids = [309];
export const modules = {
  43155: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI
    });
    var WI = sI(6226);
    const QI = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];

    function TI(II) {
      return new Promise(((RI, sI) => {
        II.onsuccess = () => {
          RI(II.result)
        }, II.onerror = () => {
          sI(II.error)
        }
      }))
    }

    function eI(II) {
      return new Promise(((RI, sI) => {
        II.oncomplete = () => {
          RI()
        }, II.onerror = () => {
          sI(II.error)
        }, II.onabort = () => {
          var RI;
          sI(null !== (RI = II.error) && void 0 !== RI ? RI : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function gI(II) {
      return IDBKeyRange.bound([II], [II, []])
    }

    function MI(II, RI) {
      return IDBKeyRange.bound([II, RI], [II, RI, []])
    }
    class OI {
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
        this.write(["recordings"], (RI => {
          RI.objectStore("recordings").put(II)
        }))
      }
      putVideoSequence(II, RI, sI) {
        this.write(["recordings", "videoSequences"], (WI => {
          WI.objectStore("recordings").put(II), WI.objectStore("videoSequences").put({
            recordingId: II.recordingId,
            segmentId: RI,
            sequence: sI
          })
        }))
      }
      appendVideo(II, RI) {
        this.write(["videoHeaders", "videoChunks"], (sI => {
          sI.objectStore("videoHeaders").put(II);
          const WI = sI.objectStore("videoChunks");
          for (const II of RI) WI.put(II)
        }))
      }
      putVideoProgress(II, RI) {
        this.write(["videoProgress", "videoChunks"], (sI => {
          if (sI.objectStore("videoProgress").put(II), RI > 0) {
            const {
              recordingId: WI,
              segmentId: QI
            } = II;
            sI.objectStore("videoChunks").delete(IDBKeyRange.bound([WI, QI, 0], [WI, QI, RI], !1, !0))
          }
        }))
      }
      removeVideoChunks(II, RI) {
        this.write(["videoChunks"], (sI => {
          sI.objectStore("videoChunks").delete(MI(II, RI))
        }))
      }
      removeVideo(II, RI) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (sI => {
          sI.objectStore("videoHeaders").delete([II, RI]), sI.objectStore("videoChunks").delete(MI(II, RI)), sI.objectStore("videoSequences").delete([II, RI]), sI.objectStore("videoProgress").delete([II, RI])
        }))
      }
      putTelemetry(II) {
        this.write(["telemetry"], (RI => {
          RI.objectStore("telemetry").put(II)
        }))
      }
      removeTelemetry(II, RI) {
        this.write(["telemetry"], (sI => {
          sI.objectStore("telemetry").delete([II, RI])
        }))
      }
      putDom(II) {
        this.write(["dom"], (RI => {
          RI.objectStore("dom").put(II)
        }))
      }
      queueDom(II, RI, sI) {
        this.write(["recordings", "dom", "domTail"], (WI => {
          WI.objectStore("recordings").put(II), WI.objectStore("dom").put(RI), WI.objectStore("domTail").delete(MI(RI.recordingId, sI))
        }), (WI => {
          console.warn(`Session replay couldn't journal page recording chunk ${RI.sequence}; a closing tab may lose it.`, WI), this.write(["recordings", "domTail"], (WI => {
            WI.objectStore("recordings").put(II), WI.objectStore("domTail").delete(MI(RI.recordingId, sI))
          }))
        }))
      }
      putDomTail(II) {
        this.tailRecordings.add(II.recordingId), this.write(["domTail"], (RI => {
          RI.objectStore("domTail").put(II)
        }))
      }
      removeDomTail(II, RI) {
        this.write(["domTail"], (sI => {
          sI.objectStore("domTail").delete(MI(II, RI))
        }))
      }
      removeDom(II, RI) {
        this.write(["dom"], (sI => {
          sI.objectStore("dom").delete([II, RI])
        }))
      }
      async listRecordings() {
        const II = await this.open();
        return await TI(II.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(II) {
        const RI = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
          sI = gI(II.recordingId),
          WI = II => TI(RI.objectStore(II).getAll(sI)),
          [QI, eI, MI, OI, lI, AI, cI] = await Promise.all([WI("videoHeaders"), WI("videoChunks"), WI("videoSequences"), WI("videoProgress"), WI("telemetry"), WI("dom"), WI("domTail")]);
        return {
          recording: II,
          telemetry: lI,
          dom: AI,
          domTails: cI,
          video: QI.map((II => {
            var RI, sI, WI;
            return {
              header: II,
              sequence: null !== (RI = null === (sI = MI.find((RI => RI.segmentId === II.segmentId))) || void 0 === sI ? void 0 : sI.sequence) && void 0 !== RI ? RI : null,
              progress: null !== (WI = OI.find((RI => RI.segmentId === II.segmentId))) && void 0 !== WI ? WI : null,
              chunks: eI.filter((RI => RI.segmentId === II.segmentId))
            }
          }))
        }
      }
      async deleteRecording(II) {
        const RI = (await this.open()).transaction([...QI], "readwrite");
        RI.objectStore("recordings").delete(II);
        for (const sI of QI.slice(1)) RI.objectStore(sI).delete(gI(II));
        await eI(RI)
      }
      async forgetSent(II, RI) {
        const sI = (await this.open()).transaction([...QI], "readwrite"),
          {
            recordingId: WI
          } = II;
        sI.objectStore("recordings").put(II);
        for (const QI of RI.videoSegmentIds) sI.objectStore("videoHeaders").delete([WI, QI]), sI.objectStore("videoChunks").delete(MI(WI, QI)), sI.objectStore("videoSequences").delete([WI, QI]), sI.objectStore("videoProgress").delete([WI, QI]);
        for (const QI of RI.telemetrySequences) sI.objectStore("telemetry").delete([WI, QI]);
        for (const QI of RI.domSequences) sI.objectStore("dom").delete([WI, QI]);
        for (const QI of RI.domTailChunks) sI.objectStore("domTail").delete(MI(WI, QI));
        await eI(sI)
      }
      write(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : II => {
          this.fail(II)
        };
        if (this.failed) return;
        const WI = WI => {
          try {
            var QI;
            const TI = WI.transaction(II, "readwrite");
            RI(TI), null === (QI = TI.commit) || void 0 === QI || QI.call(TI), eI(TI).catch(sI)
          } catch (TI) {
            sI(TI)
          }
        };
        null === this.db ? this.open().then(WI, (II => {
          this.fail(II)
        })) : WI(this.db)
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
          const RI = this.db.transaction(["domTail"], "readwrite");
          for (const II of this.tailRecordings) RI.objectStore("domTail").delete(gI(II));
          eI(RI).catch(II)
        } catch (RI) {
          II(RI)
        }
      }
      open() {
        return this.opening ??= new Promise(((II, RI) => {
          const sI = indexedDB.open(WI.i, 4);
          sI.onupgradeneeded = II => {
            const RI = sI.result;
            II.oldVersion < 1 && (RI.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), RI.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), RI.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), RI.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), RI.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), II.oldVersion < 2 && RI.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), II.oldVersion < 3 && RI.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), RI.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            })
          };
          let QI = !1;
          sI.onblocked = () => {
            QI = !0, RI(new Error("An older tab holds the upload journal at an earlier version"))
          }, sI.onsuccess = () => {
            QI ? sI.result.close() : (this.db = sI.result, this.db.onversionchange = () => {
              var II;
              this.dropTails(), null === (II = this.db) || void 0 === II || II.close(), this.db = null, this.opening = null
            }, II(sI.result))
          }, sI.onerror = () => {
            RI(sI.error)
          }
        })), this.opening
      }
    }
  },
  43136: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI,
      e: () => TI,
      g: () => gI
    });
    var WI = sI(43121);
    const QI = new TextEncoder;

    function TI(II, RI) {
      return new Blob([QI.encode(`${JSON.stringify(II)}\n`), RI], {
        type: "text/plain"
      })
    }
    class eI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = II, this.relay = RI, this.nowMs = sI, this.refused = !1, this.skipUntilMs = 0
      }
      async send(II, RI, sI, QI, eI) {
        if (this.goesDirect(RI, sI)) return null;
        const gI = TI({
            token: this.token,
            contentType: sI,
            target: II
          }, RI),
          MI = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: gI,
            signal: QI
          };
        let OI;
        try {
          const II = RI.byteLength <= WI.c ? await WI.d.fetch(this.relay.url, MI, gI.size, sI) : await fetch(this.relay.url, MI);
          if (!II.ok) throw new Error(`HTTP ${II.status}`);
          if (OI = await II.json(), "refused" !== OI.outcome && ("forwarded" !== OI.outcome || !Number.isInteger(OI.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(OI)}`)
        } catch (lI) {
          if (!0 === (null === eI || void 0 === eI ? void 0 : eI.aborted)) throw lI;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", lI), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === OI.outcome ? (console.info(`Session replay's part joiner refused to relay (${OI.reason}); uploading straight to storage.`), this.refused = !0, null) : OI.status
      }
      beacon(II, RI, sI, WI) {
        if (this.goesDirect(RI, sI)) return null;
        const QI = TI({
          token: this.token,
          contentType: sI,
          target: II
        }, RI);
        return WI.sendUploadBeacon(this.relay.url, QI, QI.size)
      }
      goesDirect(II, RI) {
        return this.refused || this.nowMs() < this.skipUntilMs || II.byteLength > this.relay.maxBytes || "video/mp4" === RI
      }
    }

    function gI(II) {
      return void 0 === (null === II || void 0 === II ? void 0 : II.relay) ? null : new eI(II.token, II.relay)
    }
    class MI {
      constructor() {
        this.relays = new Map
      }
      for (II) {
        let RI = this.relays.get(II.recordingId);
        return void 0 === RI && (RI = gI(II.partJoiner), this.relays.set(II.recordingId, RI)), RI
      }
    }
  },
  43143: (II, RI, sI) => {
    sI.d(RI, {
      b: () => JI,
      e: () => zI,
      i: () => MI
    });
    var WI = sI(43121),
      QI = sI(1485),
      TI = sI(43141);
    const eI = 1024;

    function gI(II) {
      return 6e4 + Math.ceil(II / 16384 * 1e3)
    }

    function MI(II, RI, sI) {
      const QI = new FormData;
      let TI = RI.byteLength + eI;
      for (const [eI, gI] of Object.entries(II.fields)) QI.append(eI, gI), TI += (0, WI.h)(eI) + (0, WI.h)(gI);
      return QI.append("file", new Blob([RI], {
        type: sI
      })), {
        form: QI,
        byteLength: TI
      }
    }

    function OI(II, RI, sI) {
      return new TI.c(`Segment ${II} failed with ${RI}${null===sI?"":` (${sI})`}`, RI, sI)
    }

    function lI(II) {
      if (II < 200 || II > 299) throw OI("POST", II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function AI(II, RI) {
      if ((II < 200 || II > 299) && (!RI || 412 !== II)) throw OI("PUT", II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function cI(II) {
      var RI, sI;
      if (II.ok) return null;
      let WI;
      try {
        WI = await II.text()
      } catch (QI) {
        return console.warn("Session replay couldn't read storage's error answer", QI), null
      }
      return null !== (RI = null === (sI = /<Code>([^<]+)<\/Code>/.exec(WI)) || void 0 === sI ? void 0 : sI[1]) && void 0 !== RI ? RI : null
    }
    class zI {
      constructor(II) {
        var RI;
        let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = II, this.deadline = void 0, this.relay = void 0, this.deadline = sI.deadline, this.relay = null !== (RI = sI.relay) && void 0 !== RI ? RI : null
      }
      requestPutUrl(II) {
        return this.presign(II)
      }
      requestPostTargets(II) {
        return this.presign(II)
      }
      async presign(II) {
        const RI = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(II),
          signal: this.signal(6e4)
        });
        if (!RI.ok) throw new TI.c(`Segment presign failed with ${RI.status}`, RI.status);
        return await RI.json()
      }
      async put(II, RI, sI, QI) {
        const TI = await this.sendThroughRelay({
          method: "PUT",
          url: II,
          ifNoneMatch: QI
        }, RI, sI);
        if (null !== TI) return void AI(TI, QI);
        const eI = {
            method: "PUT",
            headers: {
              "Content-Type": sI,
              ...QI ? {
                "If-None-Match": "*"
              } : {}
            },
            body: RI,
            signal: this.signal(gI(RI.byteLength))
          },
          MI = RI.byteLength <= WI.c ? await WI.d.fetch(II, eI, RI.byteLength, sI) : await fetch(II, eI);
        AI(MI.status, QI, await cI(MI))
      }
      async post(II, RI, sI) {
        const QI = await this.sendThroughRelay({
          method: "POST",
          url: II.url,
          fields: II.fields
        }, RI, sI);
        if (null !== QI) return void lI(QI);
        const {
          form: TI,
          byteLength: eI
        } = MI(II, RI, sI), OI = {
          method: "POST",
          body: TI,
          signal: this.signal(gI(eI))
        }, AI = eI <= WI.c ? await WI.d.fetch(II.url, OI, eI, sI) : await fetch(II.url, OI);
        lI(AI.status, await cI(AI))
      }
      async sendThroughRelay(II, RI, sI) {
        return null === this.relay ? null : await this.relay.send(II, RI, sI, this.signal(gI(RI.byteLength)), this.deadline)
      }
      signal(II) {
        const RI = (0, QI.C)(II);
        return void 0 === this.deadline ? RI : (0, QI.s)([this.deadline, RI])
      }
    }
    class JI {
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
  43099: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(38866),
      QI = sI.n(WI);

    function TI() {
      return QI()('(()=>{var II={11:(II,RI,sI)=>{function WI(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function QI(II){return II instanceof Uint8Array&&(!WI()||!Buffer.isBuffer(II))}function TI(II){return II instanceof ArrayBuffer}function eI(II){return!!WI()&&Buffer.isBuffer(II)}var gI=sI(17).d,MI=sI(24).e,OI="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";RI.e=function(II){if(!QI(II)&&!TI(II)&&!eI(II))throw new TypeError(OI);var RI=!1,sI=!1;QI(II)?RI=!0:TI(II)&&(sI=!0,II=new Uint8Array(II));var WI,gI,lI,AI=new MI(II),cI=AI.maxCompressedLength();if(RI?(WI=new Uint8Array(cI),lI=AI.compressToBuffer(WI)):sI?(WI=new ArrayBuffer(cI),gI=new Uint8Array(WI),lI=AI.compressToBuffer(gI)):(WI=Buffer.alloc(cI),lI=AI.compressToBuffer(WI)),!WI.slice){var zI=new Uint8Array(Array.prototype.slice.call(WI,0,lI));if(RI)return zI;if(sI)return zI.buffer;throw new Error("Not implemented")}return WI.slice(0,lI)}},24:(II,RI)=>{var sI=new Array(15);function WI(II,RI){return 506832829*II>>>RI}function QI(II,RI){return II[RI]+(II[RI+1]<<8)+(II[RI+2]<<16)+(II[RI+3]<<24)}function TI(II,RI,sI){return II[RI]===II[sI]&&II[RI+1]===II[sI+1]&&II[RI+2]===II[sI+2]&&II[RI+3]===II[sI+3]}function eI(II,RI,sI,WI,QI){return sI<=60?(WI[QI]=sI-1<<2,QI+=1):sI<256?(WI[QI]=240,WI[QI+1]=sI-1,QI+=2):(WI[QI]=244,WI[QI+1]=sI-1&255,WI[QI+2]=sI-1>>>8,QI+=3),function(II,RI,sI,WI,QI){var TI;for(TI=0;TI<QI;TI++)sI[WI+TI]=II[RI+TI]}(II,RI,WI,QI,sI),QI+sI}function gI(II,RI,sI,WI){return WI<12&&sI<2048?(II[RI]=1+(WI-4<<2)+(sI>>>8<<5),II[RI+1]=255&sI,RI+2):(II[RI]=2+(WI-1<<2),II[RI+1]=255&sI,II[RI+2]=sI>>>8,RI+3)}function MI(II,RI,sI,WI){for(;WI>=68;)RI=gI(II,RI,sI,64),WI-=64;return WI>64&&(RI=gI(II,RI,sI,60),WI-=60),gI(II,RI,sI,WI)}function OI(II,RI,gI,OI,lI){for(var AI=1;1<<AI<=gI&&AI<=14;)AI+=1;var cI=32-(AI-=1);"undefined"===typeof sI[AI]&&(sI[AI]=new Uint16Array(1<<AI));var zI,JI=sI[AI];for(zI=0;zI<JI.length;zI++)JI[zI]=0;var qI,XI,wI,EI,kI,bI,xI,SI,HI,pI,vI=RI+gI,KI=RI,rI=RI,dI=!0;if(gI>=15)for(qI=vI-15,wI=WI(QI(II,RI+=1),cI);dI;){bI=32,EI=RI;do{if(XI=wI,xI=bI>>>5,bI+=1,EI=(RI=EI)+xI,RI>qI){dI=!1;break}wI=WI(QI(II,EI),cI),kI=KI+JI[XI],JI[XI]=RI-KI}while(!TI(II,RI,kI));if(!dI)break;lI=eI(II,rI,RI-rI,OI,lI);do{for(SI=RI,HI=4;RI+HI<vI&&II[RI+HI]===II[kI+HI];)HI+=1;if(RI+=HI,lI=MI(OI,lI,SI-kI,HI),rI=RI,RI>=qI){dI=!1;break}JI[WI(QI(II,RI-1),cI)]=RI-1-KI,kI=KI+JI[pI=WI(QI(II,RI),cI)],JI[pI]=RI-KI}while(TI(II,RI,kI));if(!dI)break;wI=WI(QI(II,RI+=1),cI)}return rI<vI&&(lI=eI(II,rI,vI-rI,OI,lI)),lI}function lI(II){this.array=II}lI.prototype.maxCompressedLength=function(){var II=this.array.length;return 32+II+Math.floor(II/6)},lI.prototype.compressToBuffer=function(II){var RI,sI=this.array,WI=sI.length,QI=0,TI=0;for(TI=function(II,RI,sI){do{RI[sI]=127&II,(II>>>=7)>0&&(RI[sI]+=128),sI+=1}while(II>0);return sI}(WI,II,TI);QI<WI;)TI=OI(sI,QI,RI=Math.min(WI-QI,65536),II,TI),QI+=RI;return TI},RI.e=lI},17:(II,RI)=>{var sI=[0,255,65535,16777215,4294967295];function WI(II,RI,sI,WI,QI){var TI;for(TI=0;TI<QI;TI++)sI[WI+TI]=II[RI+TI]}function QI(II,RI,sI,WI){var QI;for(QI=0;QI<WI;QI++)II[RI+QI]=II[RI-sI+QI]}function TI(II){this.array=II,this.pos=0}TI.prototype.readUncompressedLength=function(){for(var II,RI,sI=0,WI=0;WI<32&&this.pos<this.array.length;){if(II=this.array[this.pos],this.pos+=1,(RI=127&II)<<WI>>>WI!==RI)return-1;if(sI|=RI<<WI,II<128)return sI;WI+=7}return-1},TI.prototype.uncompressToBuffer=function(II){for(var RI,TI,eI,gI,MI=this.array,OI=MI.length,lI=this.pos,AI=0;lI<MI.length;)if(RI=MI[lI],lI+=1,0===(3&RI)){if((TI=1+(RI>>>2))>60){if(lI+3>=OI)return!1;eI=TI-60,TI=1+((TI=MI[lI]+(MI[lI+1]<<8)+(MI[lI+2]<<16)+(MI[lI+3]<<24))&sI[eI]),lI+=eI}if(lI+TI>OI)return!1;WI(MI,lI,II,AI,TI),lI+=TI,AI+=TI}else{switch(3&RI){case 1:TI=4+(RI>>>2&7),gI=MI[lI]+(RI>>>5<<8),lI+=1;break;case 2:if(lI+1>=OI)return!1;TI=1+(RI>>>2),gI=MI[lI]+(MI[lI+1]<<8),lI+=2;break;case 3:if(lI+3>=OI)return!1;TI=1+(RI>>>2),gI=MI[lI]+(MI[lI+1]<<8)+(MI[lI+2]<<16)+(MI[lI+3]<<24),lI+=4}if(0===gI||gI>AI)return!1;QI(II,AI,gI,TI),AI+=TI}return!0},RI.d=TI}},RI={};var sI=function sI(WI){var QI=RI[WI];if(void 0!==QI)return QI.exports;var TI=RI[WI]={exports:{}};return II[WI](TI,TI.exports,sI),TI.exports}(11);function WI(II){const RI=(new TextEncoder).encode(II);return{bytes:(0,sI.e)(RI),inflatedBytes:RI.byteLength}}const QI=self;self.onmessage=II=>{const{id:RI,text:sI}=II.data,TI={id:RI,...WI(sI)};QI.postMessage(TI,[TI.bytes.buffer])}})();', "Worker", void 0, sI.p + "replayDomChunk.worker.45539b55.worker.js")
    }
    class eI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = II, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(II) {
        return new Promise(((RI, sI) => {
          var WI;
          const QI = null !== (WI = this.worker) && void 0 !== WI ? WI : this.start();
          if (null === QI) return void sI(this.failure);
          const TI = this.nextId++;
          this.waiting.set(TI, {
            resolve: RI,
            reject: sI
          });
          const eI = {
            id: TI,
            text: II
          };
          QI.postMessage(eI), this.watchdog ??= this.startWatchdog()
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
          this.worker = new TI
        } catch (II) {
          return this.broke(`didn't start: ${String(II)}`), null
        }
        return this.worker.onmessage = II => {
          const {
            id: RI,
            bytes: sI,
            inflatedBytes: WI
          } = II.data, QI = this.waiting.get(RI);
          this.waiting.delete(RI), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === QI || void 0 === QI || QI.resolve({
            bytes: sI,
            inflatedBytes: WI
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
        var RI;
        this.failure ??= II, this.stopWatchdog(), null === (RI = this.worker) || void 0 === RI || RI.terminate(), this.worker = null;
        for (const {
            reject: sI
          }
          of this.waiting.values()) sI(II);
        this.waiting.clear()
      }
    }
  },
  43072: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI
    });
    var WI = sI(43077);

    function QI(II) {
      const RI = (new TextEncoder).encode(II);
      return {
        bytes: (0, WI.d)(RI),
        inflatedBytes: RI.byteLength
      }
    }
  },
  43102: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    const WI = 20;
    let QI = Date.now() - performance.now();

    function TI() {
      const II = performance.now(),
        RI = Date.now();
      return Math.abs(RI - (II + QI)) > WI && (QI = RI - II), II + QI
    }
  },
  43110: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI
    });
    var WI = sI(43116),
      QI = sI(1475);

    function TI() {
      return {
        segmentUploadUrl: `${QI.clientSideServerUrls.indexUrl}${WI.l}`,
        manifestUrl: `${QI.clientSideServerUrls.indexUrl}${WI.e}`
      }
    }
  },
  43121: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI,
      d: () => eI,
      h: () => TI
    });
    var WI = sI(2096);
    const QI = 32768;

    function TI(II) {
      return (new TextEncoder).encode(II).byteLength
    }
    const eI = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(II, RI, sI, QI) {
        if (this.inFlightBytes + sI > 49152) return await fetch(II, RI);
        this.inFlightBytes += sI, this.countLabel(QI, 1);
        const TI = () => {
          this.inFlightBytes -= sI, this.countLabel(QI, -1)
        };
        let eI;
        try {
          eI = await fetch(II, {
            ...RI,
            keepalive: !0
          })
        } catch (MI) {
          var gI;
          if (TI(), null !== (gI = RI.signal) && void 0 !== gI && gI.aborted || (0, WI.b)()) throw MI;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", MI), await fetch(II, RI)
        }
        return TI(), eI
      }
      isInFlight(II) {
        var RI;
        return (null !== (RI = this.inFlightLabels.get(II)) && void 0 !== RI ? RI : 0) > 0
      }
      sendBeacon(II, RI) {
        const sI = TI(RI);
        return !(this.inFlightBytes + sI > 57344) && this.beaconSent(navigator.sendBeacon(II, new Blob([RI], {
          type: "text/plain"
        })), sI)
      }
      sendUploadBeacon(II, RI, sI) {
        return !(this.inFlightBytes + sI > 40960) && this.beaconSent(navigator.sendBeacon(II, RI), sI)
      }
      countLabel(II, RI) {
        var sI;
        void 0 !== II && this.inFlightLabels.set(II, (null !== (sI = this.inFlightLabels.get(II)) && void 0 !== sI ? sI : 0) + RI)
      }
      beaconSent(II, RI) {
        return II && (this.inFlightBytes += RI, setTimeout((() => {
          this.inFlightBytes -= RI
        }), 1e4)), II
      }
    }
  },
  43129: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI
    });
    var WI = sI(43121),
      QI = sI(1485);
    const TI = 6e4;
    async function eI(II, RI) {
      const sI = JSON.stringify(RI);
      try {
        const RI = await WI.d.fetch(II, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: sI,
          signal: (0, QI.C)(TI)
        }, (0, WI.h)(sI));
        return await async function(II) {
          if (!II.ok) return 413 === II.status ? "refused" : "retryLater";
          const RI = await II.json();
          return "rejected" in RI ? (console.warn(`Session replay manifest refused: ${RI.reason}`), RI.retryable ? "retryLater" : "refused") : "uploaded"
        }(RI)
      } catch (eI) {
        return console.warn("Session replay manifest upload failed.", eI), "retryLater"
      }
    }
  },
  43133: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI,
      d: () => MI
    });
    var WI = sI(43121);
    const QI = 16384,
      TI = 100,
      eI = (0, WI.h)(',"domSegments":[]');

    function gI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QI;
      const {
        domSegments: gI,
        ...MI
      } = II.manifest, OI = () => ({
        ...II,
        manifest: {
          ...MI,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), lI = (0, WI.h)(JSON.stringify(OI())), AI = [];
      let cI = {
          request: OI(),
          items: []
        },
        zI = lI;
      const JI = (II, RI) => {
          var sI;
          return "domSegments" === RI ? null !== (sI = II.manifest.domSegments) && void 0 !== sI ? sI : [] : "creatorGrants" === RI ? II.creatorGrants : II.manifest[RI]
        },
        qI = (II, RI, sI) => sI + (II.length > 0 ? 1 : "domSegments" === RI.list ? eI : 0);
      for (const QI of RI) {
        const II = (0, WI.h)(JSON.stringify(QI.value));
        let RI = JI(cI.request, QI.list);
        cI.items.length > 0 && (zI + qI(RI, QI, II) > sI || RI.length >= TI) && (AI.push(cI), cI = {
          request: OI(),
          items: []
        }, zI = lI, RI = JI(cI.request, QI.list)), zI += qI(RI, QI, II), "domSegments" === QI.list && (cI.request.manifest.domSegments = RI), RI.push(QI.value), cI.items.push(QI)
      }
      return AI.push(cI), AI
    }

    function MI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QI;
      return gI(II, function(II) {
        var RI;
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
        }))), ...(null !== (RI = II.manifest.domSegments) && void 0 !== RI ? RI : []).map((II => ({
          list: "domSegments",
          value: II
        })))]
      }(II), RI).map((II => {
        let {
          request: RI
        } = II;
        return RI
      }))
    }
  },
  43141: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    class WI extends Error {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(II), this.status = RI, this.storageCode = sI
      }
    }
  },
  43116: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      d: () => MI,
      e: () => QI,
      i: () => TI,
      l: () => WI,
      p: () => eI
    });
    const WI = "/index/replay/segment-upload-url",
      QI = "/index/replay/manifest";
    const TI = 65536;

    function eI(II) {
      return {
        count: Math.ceil(II.segmentDurationMs / II.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * II.bitrate / 8 * (II.partDurationMs / 1e3)) + 32768
      }
    }
    const gI = 24576,
      MI = (Math.ceil(gI / 3), 432e5)
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);