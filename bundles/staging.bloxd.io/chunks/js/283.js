export const id = 283;
export const ids = [283];
export const modules = {
  41485: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX
    });
    var fX = CX(5393);
    const aX = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];

    function nX(XX) {
      return new Promise(((RX, CX) => {
        XX.onsuccess = () => {
          RX(XX.result)
        }, XX.onerror = () => {
          CX(XX.error)
        }
      }))
    }

    function AX(XX) {
      return new Promise(((RX, CX) => {
        XX.oncomplete = () => {
          RX()
        }, XX.onerror = () => {
          CX(XX.error)
        }, XX.onabort = () => {
          var RX;
          CX(null !== (RX = XX.error) && void 0 !== RX ? RX : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function oX(XX) {
      return IDBKeyRange.bound([XX], [XX, []])
    }

    function iX(XX, RX) {
      return IDBKeyRange.bound([XX, RX], [XX, RX, []])
    }
    class LX {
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
      putRecording(XX) {
        this.write(["recordings"], (RX => {
          RX.objectStore("recordings").put(XX)
        }))
      }
      putVideoSequence(XX, RX, CX) {
        this.write(["recordings", "videoSequences"], (fX => {
          fX.objectStore("recordings").put(XX), fX.objectStore("videoSequences").put({
            recordingId: XX.recordingId,
            segmentId: RX,
            sequence: CX
          })
        }))
      }
      appendVideo(XX, RX) {
        this.write(["videoHeaders", "videoChunks"], (CX => {
          CX.objectStore("videoHeaders").put(XX);
          const fX = CX.objectStore("videoChunks");
          for (const XX of RX) fX.put(XX)
        }))
      }
      putVideoProgress(XX, RX) {
        this.write(["videoProgress", "videoChunks"], (CX => {
          if (CX.objectStore("videoProgress").put(XX), RX > 0) {
            const {
              recordingId: fX,
              segmentId: aX
            } = XX;
            CX.objectStore("videoChunks").delete(IDBKeyRange.bound([fX, aX, 0], [fX, aX, RX], !1, !0))
          }
        }))
      }
      removeVideoChunks(XX, RX) {
        this.write(["videoChunks"], (CX => {
          CX.objectStore("videoChunks").delete(iX(XX, RX))
        }))
      }
      removeVideo(XX, RX) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (CX => {
          CX.objectStore("videoHeaders").delete([XX, RX]), CX.objectStore("videoChunks").delete(iX(XX, RX)), CX.objectStore("videoSequences").delete([XX, RX]), CX.objectStore("videoProgress").delete([XX, RX])
        }))
      }
      putTelemetry(XX) {
        this.write(["telemetry"], (RX => {
          RX.objectStore("telemetry").put(XX)
        }))
      }
      removeTelemetry(XX, RX) {
        this.write(["telemetry"], (CX => {
          CX.objectStore("telemetry").delete([XX, RX])
        }))
      }
      putDom(XX) {
        this.write(["dom"], (RX => {
          RX.objectStore("dom").put(XX)
        }))
      }
      queueDom(XX, RX, CX) {
        this.write(["recordings", "dom", "domTail"], (fX => {
          fX.objectStore("recordings").put(XX), fX.objectStore("dom").put(RX), fX.objectStore("domTail").delete(iX(RX.recordingId, CX))
        }), (fX => {
          console.warn(`Session replay couldn't journal page recording chunk ${RX.sequence}; a closing tab may lose it.`, fX), this.write(["recordings", "domTail"], (fX => {
            fX.objectStore("recordings").put(XX), fX.objectStore("domTail").delete(iX(RX.recordingId, CX))
          }))
        }))
      }
      putDomTail(XX) {
        this.tailRecordings.add(XX.recordingId), this.write(["domTail"], (RX => {
          RX.objectStore("domTail").put(XX)
        }))
      }
      removeDomTail(XX, RX) {
        this.write(["domTail"], (CX => {
          CX.objectStore("domTail").delete(iX(XX, RX))
        }))
      }
      removeDom(XX, RX) {
        this.write(["dom"], (CX => {
          CX.objectStore("dom").delete([XX, RX])
        }))
      }
      async listRecordings() {
        const XX = await this.open();
        return await nX(XX.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(XX) {
        const RX = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
          CX = oX(XX.recordingId),
          fX = XX => nX(RX.objectStore(XX).getAll(CX)),
          [aX, AX, iX, LX, cX, dX, hX] = await Promise.all([fX("videoHeaders"), fX("videoChunks"), fX("videoSequences"), fX("videoProgress"), fX("telemetry"), fX("dom"), fX("domTail")]);
        return {
          recording: XX,
          telemetry: cX,
          dom: dX,
          domTails: hX,
          video: aX.map((XX => {
            var RX, CX, fX;
            return {
              header: XX,
              sequence: null !== (RX = null === (CX = iX.find((RX => RX.segmentId === XX.segmentId))) || void 0 === CX ? void 0 : CX.sequence) && void 0 !== RX ? RX : null,
              progress: null !== (fX = LX.find((RX => RX.segmentId === XX.segmentId))) && void 0 !== fX ? fX : null,
              chunks: AX.filter((RX => RX.segmentId === XX.segmentId))
            }
          }))
        }
      }
      async deleteRecording(XX) {
        const RX = (await this.open()).transaction([...aX], "readwrite");
        RX.objectStore("recordings").delete(XX);
        for (const CX of aX.slice(1)) RX.objectStore(CX).delete(oX(XX));
        await AX(RX)
      }
      async forgetSent(XX, RX) {
        const CX = (await this.open()).transaction([...aX], "readwrite"),
          {
            recordingId: fX
          } = XX;
        CX.objectStore("recordings").put(XX);
        for (const aX of RX.videoSegmentIds) CX.objectStore("videoHeaders").delete([fX, aX]), CX.objectStore("videoChunks").delete(iX(fX, aX)), CX.objectStore("videoSequences").delete([fX, aX]), CX.objectStore("videoProgress").delete([fX, aX]);
        for (const aX of RX.telemetrySequences) CX.objectStore("telemetry").delete([fX, aX]);
        for (const aX of RX.domSequences) CX.objectStore("dom").delete([fX, aX]);
        for (const aX of RX.domTailChunks) CX.objectStore("domTail").delete(iX(fX, aX));
        await AX(CX)
      }
      write(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XX => {
          this.fail(XX)
        };
        if (this.failed) return;
        const fX = fX => {
          try {
            var aX;
            const nX = fX.transaction(XX, "readwrite");
            RX(nX), null === (aX = nX.commit) || void 0 === aX || aX.call(nX), AX(nX).catch(CX)
          } catch (nX) {
            CX(nX)
          }
        };
        null === this.db ? this.open().then(fX, (XX => {
          this.fail(XX)
        })) : fX(this.db)
      }
      fail(XX) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", XX), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const XX = XX => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", XX)
        };
        try {
          const RX = this.db.transaction(["domTail"], "readwrite");
          for (const XX of this.tailRecordings) RX.objectStore("domTail").delete(oX(XX));
          AX(RX).catch(XX)
        } catch (RX) {
          XX(RX)
        }
      }
      open() {
        return this.opening ??= new Promise(((XX, RX) => {
          const CX = indexedDB.open(fX.h, 4);
          CX.onupgradeneeded = XX => {
            const RX = CX.result;
            XX.oldVersion < 1 && (RX.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), RX.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), RX.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), RX.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), RX.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), XX.oldVersion < 2 && RX.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), XX.oldVersion < 3 && RX.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), RX.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            })
          };
          let aX = !1;
          CX.onblocked = () => {
            aX = !0, RX(new Error("An older tab holds the upload journal at an earlier version"))
          }, CX.onsuccess = () => {
            aX ? CX.result.close() : (this.db = CX.result, this.db.onversionchange = () => {
              var XX;
              this.dropTails(), null === (XX = this.db) || void 0 === XX || XX.close(), this.db = null, this.opening = null
            }, XX(CX.result))
          }, CX.onerror = () => {
            RX(CX.error)
          }
        })), this.opening
      }
    }
  },
  41454: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => iX,
      g: () => nX,
      k: () => oX
    });
    var fX = CX(41448);
    const aX = new TextEncoder;

    function nX(XX, RX) {
      return new Blob([aX.encode(`${JSON.stringify(XX)}\n`), RX], {
        type: "text/plain"
      })
    }
    class AX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = XX, this.relay = RX, this.nowMs = CX, this.refused = !1, this.skipUntilMs = 0
      }
      async send(XX, RX, CX, aX, AX) {
        if (this.goesDirect(RX, CX)) return null;
        const oX = nX({
            token: this.token,
            contentType: CX,
            target: XX
          }, RX),
          iX = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: oX,
            signal: aX
          };
        let LX;
        try {
          const XX = RX.byteLength <= fX.b ? await fX.d.fetch(this.relay.url, iX, oX.size, CX) : await fetch(this.relay.url, iX);
          if (!XX.ok) throw new Error(`HTTP ${XX.status}`);
          if (LX = await XX.json(), "refused" !== LX.outcome && ("forwarded" !== LX.outcome || !Number.isInteger(LX.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(LX)}`)
        } catch (cX) {
          if (!0 === (null === AX || void 0 === AX ? void 0 : AX.aborted)) throw cX;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", cX), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === LX.outcome ? (console.info(`Session replay's part joiner refused to relay (${LX.reason}); uploading straight to storage.`), this.refused = !0, null) : LX.status
      }
      beacon(XX, RX, CX, fX) {
        if (this.goesDirect(RX, CX)) return null;
        const aX = nX({
          token: this.token,
          contentType: CX,
          target: XX
        }, RX);
        return fX.sendUploadBeacon(this.relay.url, aX, aX.size)
      }
      goesDirect(XX, RX) {
        return this.refused || this.nowMs() < this.skipUntilMs || XX.byteLength > this.relay.maxBytes || "video/mp4" === RX
      }
    }

    function oX(XX) {
      return void 0 === (null === XX || void 0 === XX ? void 0 : XX.relay) ? null : new AX(XX.token, XX.relay)
    }
    class iX {
      constructor() {
        this.relays = new Map
      }
      for (XX) {
        let RX = this.relays.get(XX.recordingId);
        return void 0 === RX && (RX = oX(XX.partJoiner), this.relays.set(XX.recordingId, RX)), RX
      }
    }
  },
  41472: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => GX,
      d: () => PX,
      e: () => iX
    });
    var fX = CX(41448),
      aX = CX(1298),
      nX = CX(41456);
    const AX = 1024;

    function oX(XX) {
      return 6e4 + Math.ceil(XX / 16384 * 1e3)
    }

    function iX(XX, RX, CX) {
      const aX = new FormData;
      let nX = RX.byteLength + AX;
      for (const [AX, oX] of Object.entries(XX.fields)) aX.append(AX, oX), nX += (0, fX.g)(AX) + (0, fX.g)(oX);
      return aX.append("file", new Blob([RX], {
        type: CX
      })), {
        form: aX,
        byteLength: nX
      }
    }

    function LX(XX, RX, CX) {
      return new nX.e(`Segment ${XX} failed with ${RX}${null===CX?"":` (${CX})`}`, RX, CX)
    }

    function cX(XX) {
      if (XX < 200 || XX > 299) throw LX("POST", XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function dX(XX, RX) {
      if ((XX < 200 || XX > 299) && (!RX || 412 !== XX)) throw LX("PUT", XX, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function hX(XX) {
      var RX, CX;
      if (XX.ok) return null;
      let fX;
      try {
        fX = await XX.text()
      } catch (aX) {
        return console.warn("Session replay couldn't read storage's error answer", aX), null
      }
      return null !== (RX = null === (CX = /<Code>([^<]+)<\/Code>/.exec(fX)) || void 0 === CX ? void 0 : CX[1]) && void 0 !== RX ? RX : null
    }
    class PX {
      constructor(XX) {
        var RX;
        let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = XX, this.deadline = void 0, this.relay = void 0, this.deadline = CX.deadline, this.relay = null !== (RX = CX.relay) && void 0 !== RX ? RX : null
      }
      requestPutUrl(XX) {
        return this.presign(XX)
      }
      requestPostTargets(XX) {
        return this.presign(XX)
      }
      async presign(XX) {
        const RX = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(XX),
          signal: this.signal(6e4)
        });
        if (!RX.ok) throw new nX.e(`Segment presign failed with ${RX.status}`, RX.status);
        return await RX.json()
      }
      async put(XX, RX, CX, aX) {
        const nX = await this.sendThroughRelay({
          method: "PUT",
          url: XX,
          ifNoneMatch: aX
        }, RX, CX);
        if (null !== nX) return void dX(nX, aX);
        const AX = {
            method: "PUT",
            headers: {
              "Content-Type": CX,
              ...aX ? {
                "If-None-Match": "*"
              } : {}
            },
            body: RX,
            signal: this.signal(oX(RX.byteLength))
          },
          iX = RX.byteLength <= fX.b ? await fX.d.fetch(XX, AX, RX.byteLength, CX) : await fetch(XX, AX);
        dX(iX.status, aX, await hX(iX))
      }
      async post(XX, RX, CX) {
        const aX = await this.sendThroughRelay({
          method: "POST",
          url: XX.url,
          fields: XX.fields
        }, RX, CX);
        if (null !== aX) return void cX(aX);
        const {
          form: nX,
          byteLength: AX
        } = iX(XX, RX, CX), LX = {
          method: "POST",
          body: nX,
          signal: this.signal(oX(AX))
        }, dX = AX <= fX.b ? await fX.d.fetch(XX.url, LX, AX, CX) : await fetch(XX.url, LX);
        cX(dX.status, await hX(dX))
      }
      async sendThroughRelay(XX, RX, CX) {
        return null === this.relay ? null : await this.relay.send(XX, RX, CX, this.signal(oX(RX.byteLength)), this.deadline)
      }
      signal(XX) {
        const RX = (0, aX.u)(XX);
        return void 0 === this.deadline ? RX : (0, aX.o)([this.deadline, RX])
      }
    }
    class GX {
      async requestPutUrl(XX) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(XX) {
        return {
          targets: Array.from({
            length: XX.parts.count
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
  41431: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX
    });
    var fX = CX(37540),
      aX = CX.n(fX);

    function nX() {
      return aX()('(()=>{var XX={5:(XX,RX,CX)=>{function fX(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function aX(XX){return XX instanceof Uint8Array&&(!fX()||!Buffer.isBuffer(XX))}function nX(XX){return XX instanceof ArrayBuffer}function AX(XX){return!!fX()&&Buffer.isBuffer(XX)}var oX=CX(10).c,iX=CX(15).b,LX="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";RX.c=function(XX){if(!aX(XX)&&!nX(XX)&&!AX(XX))throw new TypeError(LX);var RX=!1,CX=!1;aX(XX)?RX=!0:nX(XX)&&(CX=!0,XX=new Uint8Array(XX));var fX,oX,cX,dX=new iX(XX),hX=dX.maxCompressedLength();if(RX?(fX=new Uint8Array(hX),cX=dX.compressToBuffer(fX)):CX?(fX=new ArrayBuffer(hX),oX=new Uint8Array(fX),cX=dX.compressToBuffer(oX)):(fX=Buffer.alloc(hX),cX=dX.compressToBuffer(fX)),!fX.slice){var PX=new Uint8Array(Array.prototype.slice.call(fX,0,cX));if(RX)return PX;if(CX)return PX.buffer;throw new Error("Not implemented")}return fX.slice(0,cX)}},15:(XX,RX)=>{var CX=new Array(15);function fX(XX,RX){return 506832829*XX>>>RX}function aX(XX,RX){return XX[RX]+(XX[RX+1]<<8)+(XX[RX+2]<<16)+(XX[RX+3]<<24)}function nX(XX,RX,CX){return XX[RX]===XX[CX]&&XX[RX+1]===XX[CX+1]&&XX[RX+2]===XX[CX+2]&&XX[RX+3]===XX[CX+3]}function AX(XX,RX,CX,fX,aX){return CX<=60?(fX[aX]=CX-1<<2,aX+=1):CX<256?(fX[aX]=240,fX[aX+1]=CX-1,aX+=2):(fX[aX]=244,fX[aX+1]=CX-1&255,fX[aX+2]=CX-1>>>8,aX+=3),function(XX,RX,CX,fX,aX){var nX;for(nX=0;nX<aX;nX++)CX[fX+nX]=XX[RX+nX]}(XX,RX,fX,aX,CX),aX+CX}function oX(XX,RX,CX,fX){return fX<12&&CX<2048?(XX[RX]=1+(fX-4<<2)+(CX>>>8<<5),XX[RX+1]=255&CX,RX+2):(XX[RX]=2+(fX-1<<2),XX[RX+1]=255&CX,XX[RX+2]=CX>>>8,RX+3)}function iX(XX,RX,CX,fX){for(;fX>=68;)RX=oX(XX,RX,CX,64),fX-=64;return fX>64&&(RX=oX(XX,RX,CX,60),fX-=60),oX(XX,RX,CX,fX)}function LX(XX,RX,oX,LX,cX){for(var dX=1;1<<dX<=oX&&dX<=14;)dX+=1;var hX=32-(dX-=1);"undefined"===typeof CX[dX]&&(CX[dX]=new Uint16Array(1<<dX));var PX,GX=CX[dX];for(PX=0;PX<GX.length;PX++)GX[PX]=0;var NX,eX,bX,QX,TX,uX,jX,SX,zX,WX,ZX=RX+oX,JX=RX,pX=RX,BX=!0;if(oX>=15)for(NX=ZX-15,bX=fX(aX(XX,RX+=1),hX);BX;){uX=32,QX=RX;do{if(eX=bX,jX=uX>>>5,uX+=1,QX=(RX=QX)+jX,RX>NX){BX=!1;break}bX=fX(aX(XX,QX),hX),TX=JX+GX[eX],GX[eX]=RX-JX}while(!nX(XX,RX,TX));if(!BX)break;cX=AX(XX,pX,RX-pX,LX,cX);do{for(SX=RX,zX=4;RX+zX<ZX&&XX[RX+zX]===XX[TX+zX];)zX+=1;if(RX+=zX,cX=iX(LX,cX,SX-TX,zX),pX=RX,RX>=NX){BX=!1;break}GX[fX(aX(XX,RX-1),hX)]=RX-1-JX,TX=JX+GX[WX=fX(aX(XX,RX),hX)],GX[WX]=RX-JX}while(nX(XX,RX,TX));if(!BX)break;bX=fX(aX(XX,RX+=1),hX)}return pX<ZX&&(cX=AX(XX,pX,ZX-pX,LX,cX)),cX}function cX(XX){this.array=XX}cX.prototype.maxCompressedLength=function(){var XX=this.array.length;return 32+XX+Math.floor(XX/6)},cX.prototype.compressToBuffer=function(XX){var RX,CX=this.array,fX=CX.length,aX=0,nX=0;for(nX=function(XX,RX,CX){do{RX[CX]=127&XX,(XX>>>=7)>0&&(RX[CX]+=128),CX+=1}while(XX>0);return CX}(fX,XX,nX);aX<fX;)nX=LX(CX,aX,RX=Math.min(fX-aX,65536),XX,nX),aX+=RX;return nX},RX.b=cX},10:(XX,RX)=>{var CX=[0,255,65535,16777215,4294967295];function fX(XX,RX,CX,fX,aX){var nX;for(nX=0;nX<aX;nX++)CX[fX+nX]=XX[RX+nX]}function aX(XX,RX,CX,fX){var aX;for(aX=0;aX<fX;aX++)XX[RX+aX]=XX[RX-CX+aX]}function nX(XX){this.array=XX,this.pos=0}nX.prototype.readUncompressedLength=function(){for(var XX,RX,CX=0,fX=0;fX<32&&this.pos<this.array.length;){if(XX=this.array[this.pos],this.pos+=1,(RX=127&XX)<<fX>>>fX!==RX)return-1;if(CX|=RX<<fX,XX<128)return CX;fX+=7}return-1},nX.prototype.uncompressToBuffer=function(XX){for(var RX,nX,AX,oX,iX=this.array,LX=iX.length,cX=this.pos,dX=0;cX<iX.length;)if(RX=iX[cX],cX+=1,0===(3&RX)){if((nX=1+(RX>>>2))>60){if(cX+3>=LX)return!1;AX=nX-60,nX=1+((nX=iX[cX]+(iX[cX+1]<<8)+(iX[cX+2]<<16)+(iX[cX+3]<<24))&CX[AX]),cX+=AX}if(cX+nX>LX)return!1;fX(iX,cX,XX,dX,nX),cX+=nX,dX+=nX}else{switch(3&RX){case 1:nX=4+(RX>>>2&7),oX=iX[cX]+(RX>>>5<<8),cX+=1;break;case 2:if(cX+1>=LX)return!1;nX=1+(RX>>>2),oX=iX[cX]+(iX[cX+1]<<8),cX+=2;break;case 3:if(cX+3>=LX)return!1;nX=1+(RX>>>2),oX=iX[cX]+(iX[cX+1]<<8)+(iX[cX+2]<<16)+(iX[cX+3]<<24),cX+=4}if(0===oX||oX>dX)return!1;aX(XX,dX,oX,nX),dX+=nX}return!0},RX.c=nX}},RX={};var CX=function CX(fX){var aX=RX[fX];if(void 0!==aX)return aX.exports;var nX=RX[fX]={exports:{}};return XX[fX](nX,nX.exports,CX),nX.exports}(5);function fX(XX){const RX=(new TextEncoder).encode(XX);return{bytes:(0,CX.c)(RX),inflatedBytes:RX.byteLength}}const aX=self;self.onmessage=XX=>{const{id:RX,text:CX}=XX.data,nX={id:RX,...fX(CX)};aX.postMessage(nX,[nX.bytes.buffer])}})();', "Worker", void 0, CX.p + "replayDomChunk.worker.76e978d2.worker.js")
    }
    class AX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = XX, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(XX) {
        return new Promise(((RX, CX) => {
          var fX;
          const aX = null !== (fX = this.worker) && void 0 !== fX ? fX : this.start();
          if (null === aX) return void CX(this.failure);
          const nX = this.nextId++;
          this.waiting.set(nX, {
            resolve: RX,
            reject: CX
          });
          const AX = {
            id: nX,
            text: XX
          };
          aX.postMessage(AX), this.watchdog ??= this.startWatchdog()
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
          this.worker = new nX
        } catch (XX) {
          return this.broke(`didn't start: ${String(XX)}`), null
        }
        return this.worker.onmessage = XX => {
          const {
            id: RX,
            bytes: CX,
            inflatedBytes: fX
          } = XX.data, aX = this.waiting.get(RX);
          this.waiting.delete(RX), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === aX || void 0 === aX || aX.resolve({
            bytes: CX,
            inflatedBytes: fX
          })
        }, this.worker.onerror = XX => {
          this.broke(XX.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const XX = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - XX > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(XX) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${XX}`), this.fail(new Error(`page recording worker failed: ${XX}`))
      }
      fail(XX) {
        var RX;
        this.failure ??= XX, this.stopWatchdog(), null === (RX = this.worker) || void 0 === RX || RX.terminate(), this.worker = null;
        for (const {
            reject: CX
          }
          of this.waiting.values()) CX(XX);
        this.waiting.clear()
      }
    }
  },
  41417: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX
    });
    var fX = CX(41419);

    function aX(XX) {
      const RX = (new TextEncoder).encode(XX);
      return {
        bytes: (0, fX.c)(RX),
        inflatedBytes: RX.byteLength
      }
    }
  },
  41463: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX
    });
    const fX = 20;
    let aX = Date.now() - performance.now();

    function nX() {
      const XX = performance.now(),
        RX = Date.now();
      return Math.abs(RX - (XX + aX)) > fX && (aX = RX - XX), XX + aX
    }
  },
  41438: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(41445),
      aX = CX(1288);

    function nX() {
      return {
        segmentUploadUrl: `${aX.clientSideServerUrls.indexUrl}${fX.l}`,
        manifestUrl: `${aX.clientSideServerUrls.indexUrl}${fX.h}`
      }
    }
  },
  41448: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX,
      d: () => nX,
      g: () => aX
    });
    const fX = 32768;

    function aX(XX) {
      return (new TextEncoder).encode(XX).byteLength
    }
    const nX = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(XX, RX, CX, fX) {
        if (this.inFlightBytes + CX > 49152) return await fetch(XX, RX);
        this.inFlightBytes += CX, this.countLabel(fX, 1);
        const aX = () => {
          this.inFlightBytes -= CX, this.countLabel(fX, -1)
        };
        let nX;
        try {
          nX = await fetch(XX, {
            ...RX,
            keepalive: !0
          })
        } catch (oX) {
          var AX;
          if (aX(), null !== (AX = RX.signal) && void 0 !== AX && AX.aborted) throw oX;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", oX), await fetch(XX, RX)
        }
        return aX(), nX
      }
      isInFlight(XX) {
        var RX;
        return (null !== (RX = this.inFlightLabels.get(XX)) && void 0 !== RX ? RX : 0) > 0
      }
      sendBeacon(XX, RX) {
        const CX = aX(RX);
        return !(this.inFlightBytes + CX > 57344) && this.beaconSent(navigator.sendBeacon(XX, new Blob([RX], {
          type: "text/plain"
        })), CX)
      }
      sendUploadBeacon(XX, RX, CX) {
        return !(this.inFlightBytes + CX > 40960) && this.beaconSent(navigator.sendBeacon(XX, RX), CX)
      }
      countLabel(XX, RX) {
        var CX;
        void 0 !== XX && this.inFlightLabels.set(XX, (null !== (CX = this.inFlightLabels.get(XX)) && void 0 !== CX ? CX : 0) + RX)
      }
      beaconSent(XX, RX) {
        return XX && (this.inFlightBytes += RX, setTimeout((() => {
          this.inFlightBytes -= RX
        }), 1e4)), XX
      }
    }
  },
  41467: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX
    });
    var fX = CX(41448),
      aX = CX(1298);
    const nX = 6e4;
    async function AX(XX, RX) {
      const CX = JSON.stringify(RX);
      try {
        const RX = await fX.d.fetch(XX, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: CX,
          signal: (0, aX.u)(nX)
        }, (0, fX.g)(CX));
        return await async function(XX) {
          if (!XX.ok) return 413 === XX.status ? "refused" : "retryLater";
          const RX = await XX.json();
          return "rejected" in RX ? (console.warn(`Session replay manifest refused: ${RX.reason}`), RX.retryable ? "retryLater" : "refused") : "uploaded"
        }(RX)
      } catch (AX) {
        return console.warn("Session replay manifest upload failed.", AX), "retryLater"
      }
    }
  },
  41469: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX,
      i: () => iX
    });
    var fX = CX(41448);
    const aX = 16384,
      nX = 100,
      AX = (0, fX.g)(',"domSegments":[]');

    function oX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aX;
      const {
        domSegments: oX,
        ...iX
      } = XX.manifest, LX = () => ({
        ...XX,
        manifest: {
          ...iX,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), cX = (0, fX.g)(JSON.stringify(LX())), dX = [];
      let hX = {
          request: LX(),
          items: []
        },
        PX = cX;
      const GX = (XX, RX) => {
          var CX;
          return "domSegments" === RX ? null !== (CX = XX.manifest.domSegments) && void 0 !== CX ? CX : [] : "creatorGrants" === RX ? XX.creatorGrants : XX.manifest[RX]
        },
        NX = (XX, RX, CX) => CX + (XX.length > 0 ? 1 : "domSegments" === RX.list ? AX : 0);
      for (const aX of RX) {
        const XX = (0, fX.g)(JSON.stringify(aX.value));
        let RX = GX(hX.request, aX.list);
        hX.items.length > 0 && (PX + NX(RX, aX, XX) > CX || RX.length >= nX) && (dX.push(hX), hX = {
          request: LX(),
          items: []
        }, PX = cX, RX = GX(hX.request, aX.list)), PX += NX(RX, aX, XX), "domSegments" === aX.list && (hX.request.manifest.domSegments = RX), RX.push(aX.value), hX.items.push(aX)
      }
      return dX.push(hX), dX
    }

    function iX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aX;
      return oX(XX, function(XX) {
        var RX;
        return [...XX.creatorGrants.map((XX => ({
          list: "creatorGrants",
          value: XX
        }))), ...XX.manifest.games.map((XX => ({
          list: "games",
          value: XX
        }))), ...XX.manifest.videoSegments.map((XX => ({
          list: "videoSegments",
          value: XX
        }))), ...XX.manifest.telemetrySegments.map((XX => ({
          list: "telemetrySegments",
          value: XX
        }))), ...(null !== (RX = XX.manifest.domSegments) && void 0 !== RX ? RX : []).map((XX => ({
          list: "domSegments",
          value: XX
        })))]
      }(XX), RX).map((XX => {
        let {
          request: RX
        } = XX;
        return RX
      }))
    }
  },
  41456: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX
    });
    class fX extends Error {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(XX), this.status = RX, this.storageCode = CX
      }
    }
  },
  41445: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX,
      h: () => aX,
      j: () => nX,
      l: () => fX,
      p: () => AX
    });
    const fX = "/index/replay/segment-upload-url",
      aX = "/index/replay/manifest";
    const nX = 65536;

    function AX(XX) {
      return {
        count: Math.ceil(XX.segmentDurationMs / XX.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * XX.bitrate / 8 * (XX.partDurationMs / 1e3)) + 32768
      }
    }
    const oX = 432e5
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);