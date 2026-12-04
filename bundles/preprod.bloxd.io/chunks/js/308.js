export const id = 308;
export const ids = [308];
export const modules = {
  42973: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => oF
    });
    var KF = IF(6069);
    const sF = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];

    function AF(FF) {
      return new Promise(((cF, IF) => {
        FF.onsuccess = () => {
          cF(FF.result)
        }, FF.onerror = () => {
          IF(FF.error)
        }
      }))
    }

    function uF(FF) {
      return new Promise(((cF, IF) => {
        FF.oncomplete = () => {
          cF()
        }, FF.onerror = () => {
          IF(FF.error)
        }, FF.onabort = () => {
          var cF;
          IF(null !== (cF = FF.error) && void 0 !== cF ? cF : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function iF(FF) {
      return IDBKeyRange.bound([FF], [FF, []])
    }

    function bF(FF, cF) {
      return IDBKeyRange.bound([FF, cF], [FF, cF, []])
    }
    class oF {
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
      putRecording(FF) {
        this.write(["recordings"], (cF => {
          cF.objectStore("recordings").put(FF)
        }))
      }
      putVideoSequence(FF, cF, IF) {
        this.write(["recordings", "videoSequences"], (KF => {
          KF.objectStore("recordings").put(FF), KF.objectStore("videoSequences").put({
            recordingId: FF.recordingId,
            segmentId: cF,
            sequence: IF
          })
        }))
      }
      appendVideo(FF, cF) {
        this.write(["videoHeaders", "videoChunks"], (IF => {
          IF.objectStore("videoHeaders").put(FF);
          const KF = IF.objectStore("videoChunks");
          for (const FF of cF) KF.put(FF)
        }))
      }
      putVideoProgress(FF, cF) {
        this.write(["videoProgress", "videoChunks"], (IF => {
          if (IF.objectStore("videoProgress").put(FF), cF > 0) {
            const {
              recordingId: KF,
              segmentId: sF
            } = FF;
            IF.objectStore("videoChunks").delete(IDBKeyRange.bound([KF, sF, 0], [KF, sF, cF], !1, !0))
          }
        }))
      }
      removeVideoChunks(FF, cF) {
        this.write(["videoChunks"], (IF => {
          IF.objectStore("videoChunks").delete(bF(FF, cF))
        }))
      }
      removeVideo(FF, cF) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (IF => {
          IF.objectStore("videoHeaders").delete([FF, cF]), IF.objectStore("videoChunks").delete(bF(FF, cF)), IF.objectStore("videoSequences").delete([FF, cF]), IF.objectStore("videoProgress").delete([FF, cF])
        }))
      }
      putTelemetry(FF) {
        this.write(["telemetry"], (cF => {
          cF.objectStore("telemetry").put(FF)
        }))
      }
      removeTelemetry(FF, cF) {
        this.write(["telemetry"], (IF => {
          IF.objectStore("telemetry").delete([FF, cF])
        }))
      }
      putDom(FF) {
        this.write(["dom"], (cF => {
          cF.objectStore("dom").put(FF)
        }))
      }
      queueDom(FF, cF, IF) {
        this.write(["recordings", "dom", "domTail"], (KF => {
          KF.objectStore("recordings").put(FF), KF.objectStore("dom").put(cF), KF.objectStore("domTail").delete(bF(cF.recordingId, IF))
        }), (KF => {
          console.warn(`Session replay couldn't journal page recording chunk ${cF.sequence}; a closing tab may lose it.`, KF), this.write(["recordings", "domTail"], (KF => {
            KF.objectStore("recordings").put(FF), KF.objectStore("domTail").delete(bF(cF.recordingId, IF))
          }))
        }))
      }
      putDomTail(FF) {
        this.tailRecordings.add(FF.recordingId), this.write(["domTail"], (cF => {
          cF.objectStore("domTail").put(FF)
        }))
      }
      removeDomTail(FF, cF) {
        this.write(["domTail"], (IF => {
          IF.objectStore("domTail").delete(bF(FF, cF))
        }))
      }
      removeDom(FF, cF) {
        this.write(["dom"], (IF => {
          IF.objectStore("dom").delete([FF, cF])
        }))
      }
      async listRecordings() {
        const FF = await this.open();
        return await AF(FF.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(FF) {
        const cF = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
          IF = iF(FF.recordingId),
          KF = FF => AF(cF.objectStore(FF).getAll(IF)),
          [sF, uF, bF, oF, rF, GF, kF] = await Promise.all([KF("videoHeaders"), KF("videoChunks"), KF("videoSequences"), KF("videoProgress"), KF("telemetry"), KF("dom"), KF("domTail")]);
        return {
          recording: FF,
          telemetry: rF,
          dom: GF,
          domTails: kF,
          video: sF.map((FF => {
            var cF, IF, KF;
            return {
              header: FF,
              sequence: null !== (cF = null === (IF = bF.find((cF => cF.segmentId === FF.segmentId))) || void 0 === IF ? void 0 : IF.sequence) && void 0 !== cF ? cF : null,
              progress: null !== (KF = oF.find((cF => cF.segmentId === FF.segmentId))) && void 0 !== KF ? KF : null,
              chunks: uF.filter((cF => cF.segmentId === FF.segmentId))
            }
          }))
        }
      }
      async deleteRecording(FF) {
        const cF = (await this.open()).transaction([...sF], "readwrite");
        cF.objectStore("recordings").delete(FF);
        for (const IF of sF.slice(1)) cF.objectStore(IF).delete(iF(FF));
        await uF(cF)
      }
      async forgetSent(FF, cF) {
        const IF = (await this.open()).transaction([...sF], "readwrite"),
          {
            recordingId: KF
          } = FF;
        IF.objectStore("recordings").put(FF);
        for (const sF of cF.videoSegmentIds) IF.objectStore("videoHeaders").delete([KF, sF]), IF.objectStore("videoChunks").delete(bF(KF, sF)), IF.objectStore("videoSequences").delete([KF, sF]), IF.objectStore("videoProgress").delete([KF, sF]);
        for (const sF of cF.telemetrySequences) IF.objectStore("telemetry").delete([KF, sF]);
        for (const sF of cF.domSequences) IF.objectStore("dom").delete([KF, sF]);
        for (const sF of cF.domTailChunks) IF.objectStore("domTail").delete(bF(KF, sF));
        await uF(IF)
      }
      write(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF => {
          this.fail(FF)
        };
        if (this.failed) return;
        const KF = KF => {
          try {
            var sF;
            const AF = KF.transaction(FF, "readwrite");
            cF(AF), null === (sF = AF.commit) || void 0 === sF || sF.call(AF), uF(AF).catch(IF)
          } catch (AF) {
            IF(AF)
          }
        };
        null === this.db ? this.open().then(KF, (FF => {
          this.fail(FF)
        })) : KF(this.db)
      }
      fail(FF) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", FF), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const FF = FF => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", FF)
        };
        try {
          const cF = this.db.transaction(["domTail"], "readwrite");
          for (const FF of this.tailRecordings) cF.objectStore("domTail").delete(iF(FF));
          uF(cF).catch(FF)
        } catch (cF) {
          FF(cF)
        }
      }
      open() {
        return this.opening ??= new Promise(((FF, cF) => {
          const IF = indexedDB.open(KF.p, 4);
          IF.onupgradeneeded = FF => {
            const cF = IF.result;
            FF.oldVersion < 1 && (cF.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), cF.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), cF.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), cF.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), cF.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), FF.oldVersion < 2 && cF.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), FF.oldVersion < 3 && cF.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), cF.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            })
          };
          let sF = !1;
          IF.onblocked = () => {
            sF = !0, cF(new Error("An older tab holds the upload journal at an earlier version"))
          }, IF.onsuccess = () => {
            sF ? IF.result.close() : (this.db = IF.result, this.db.onversionchange = () => {
              var FF;
              this.dropTails(), null === (FF = this.db) || void 0 === FF || FF.close(), this.db = null, this.opening = null
            }, FF(IF.result))
          }, IF.onerror = () => {
            cF(IF.error)
          }
        })), this.opening
      }
    }
  },
  42943: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => bF,
      f: () => AF,
      i: () => iF
    });
    var KF = IF(42927);
    const sF = new TextEncoder;

    function AF(FF, cF) {
      return new Blob([sF.encode(`${JSON.stringify(FF)}\n`), cF], {
        type: "text/plain"
      })
    }
    class uF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = FF, this.relay = cF, this.nowMs = IF, this.refused = !1, this.skipUntilMs = 0
      }
      async send(FF, cF, IF, sF, uF) {
        if (this.goesDirect(cF, IF)) return null;
        const iF = AF({
            token: this.token,
            contentType: IF,
            target: FF
          }, cF),
          bF = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: iF,
            signal: sF
          };
        let oF;
        try {
          const FF = cF.byteLength <= KF.e ? await KF.g.fetch(this.relay.url, bF, iF.size, IF) : await fetch(this.relay.url, bF);
          if (!FF.ok) throw new Error(`HTTP ${FF.status}`);
          if (oF = await FF.json(), "refused" !== oF.outcome && ("forwarded" !== oF.outcome || !Number.isInteger(oF.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(oF)}`)
        } catch (rF) {
          if (!0 === (null === uF || void 0 === uF ? void 0 : uF.aborted)) throw rF;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", rF), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === oF.outcome ? (console.info(`Session replay's part joiner refused to relay (${oF.reason}); uploading straight to storage.`), this.refused = !0, null) : oF.status
      }
      beacon(FF, cF, IF, KF) {
        if (this.goesDirect(cF, IF)) return null;
        const sF = AF({
          token: this.token,
          contentType: IF,
          target: FF
        }, cF);
        return KF.sendUploadBeacon(this.relay.url, sF, sF.size)
      }
      goesDirect(FF, cF) {
        return this.refused || this.nowMs() < this.skipUntilMs || FF.byteLength > this.relay.maxBytes || "video/mp4" === cF
      }
    }

    function iF(FF) {
      return void 0 === (null === FF || void 0 === FF ? void 0 : FF.relay) ? null : new uF(FF.token, FF.relay)
    }
    class bF {
      constructor() {
        this.relays = new Map
      }
      for (FF) {
        let cF = this.relays.get(FF.recordingId);
        return void 0 === cF && (cF = iF(FF.partJoiner), this.relays.set(FF.recordingId, cF)), cF
      }
    }
  },
  42952: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => YF,
      f: () => QF,
      j: () => bF
    });
    var KF = IF(42927),
      sF = IF(1413),
      AF = IF(42950);
    const uF = 1024;

    function iF(FF) {
      return 6e4 + Math.ceil(FF / 16384 * 1e3)
    }

    function bF(FF, cF, IF) {
      const sF = new FormData;
      let AF = cF.byteLength + uF;
      for (const [uF, iF] of Object.entries(FF.fields)) sF.append(uF, iF), AF += (0, KF.h)(uF) + (0, KF.h)(iF);
      return sF.append("file", new Blob([cF], {
        type: IF
      })), {
        form: sF,
        byteLength: AF
      }
    }

    function oF(FF, cF, IF) {
      return new AF.d(`Segment ${FF} failed with ${cF}${null===IF?"":` (${IF})`}`, cF, IF)
    }

    function rF(FF) {
      if (FF < 200 || FF > 299) throw oF("POST", FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function GF(FF, cF) {
      if ((FF < 200 || FF > 299) && (!cF || 412 !== FF)) throw oF("PUT", FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function kF(FF) {
      var cF, IF;
      if (FF.ok) return null;
      let KF;
      try {
        KF = await FF.text()
      } catch (sF) {
        return console.warn("Session replay couldn't read storage's error answer", sF), null
      }
      return null !== (cF = null === (IF = /<Code>([^<]+)<\/Code>/.exec(KF)) || void 0 === IF ? void 0 : IF[1]) && void 0 !== cF ? cF : null
    }
    class QF {
      constructor(FF) {
        var cF;
        let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = FF, this.deadline = void 0, this.relay = void 0, this.deadline = IF.deadline, this.relay = null !== (cF = IF.relay) && void 0 !== cF ? cF : null
      }
      requestPutUrl(FF) {
        return this.presign(FF)
      }
      requestPostTargets(FF) {
        return this.presign(FF)
      }
      async presign(FF) {
        const cF = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(FF),
          signal: this.signal(6e4)
        });
        if (!cF.ok) throw new AF.d(`Segment presign failed with ${cF.status}`, cF.status);
        return await cF.json()
      }
      async put(FF, cF, IF, sF) {
        const AF = await this.sendThroughRelay({
          method: "PUT",
          url: FF,
          ifNoneMatch: sF
        }, cF, IF);
        if (null !== AF) return void GF(AF, sF);
        const uF = {
            method: "PUT",
            headers: {
              "Content-Type": IF,
              ...sF ? {
                "If-None-Match": "*"
              } : {}
            },
            body: cF,
            signal: this.signal(iF(cF.byteLength))
          },
          bF = cF.byteLength <= KF.e ? await KF.g.fetch(FF, uF, cF.byteLength, IF) : await fetch(FF, uF);
        GF(bF.status, sF, await kF(bF))
      }
      async post(FF, cF, IF) {
        const sF = await this.sendThroughRelay({
          method: "POST",
          url: FF.url,
          fields: FF.fields
        }, cF, IF);
        if (null !== sF) return void rF(sF);
        const {
          form: AF,
          byteLength: uF
        } = bF(FF, cF, IF), oF = {
          method: "POST",
          body: AF,
          signal: this.signal(iF(uF))
        }, GF = uF <= KF.e ? await KF.g.fetch(FF.url, oF, uF, IF) : await fetch(FF.url, oF);
        rF(GF.status, await kF(GF))
      }
      async sendThroughRelay(FF, cF, IF) {
        return null === this.relay ? null : await this.relay.send(FF, cF, IF, this.signal(iF(cF.byteLength)), this.deadline)
      }
      signal(FF) {
        const cF = (0, sF.A)(FF);
        return void 0 === this.deadline ? cF : (0, sF.r)([this.deadline, cF])
      }
    }
    class YF {
      async requestPutUrl(FF) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(FF) {
        return {
          targets: Array.from({
            length: FF.parts.count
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
  42903: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF
    });
    var KF = IF(38730),
      sF = IF.n(KF);

    function AF() {
      return sF()('(()=>{var FF={10:(FF,cF,IF)=>{function KF(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function sF(FF){return FF instanceof Uint8Array&&(!KF()||!Buffer.isBuffer(FF))}function AF(FF){return FF instanceof ArrayBuffer}function uF(FF){return!!KF()&&Buffer.isBuffer(FF)}var iF=IF(18).e,bF=IF(24).b,oF="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";cF.c=function(FF){if(!sF(FF)&&!AF(FF)&&!uF(FF))throw new TypeError(oF);var cF=!1,IF=!1;sF(FF)?cF=!0:AF(FF)&&(IF=!0,FF=new Uint8Array(FF));var KF,iF,rF,GF=new bF(FF),kF=GF.maxCompressedLength();if(cF?(KF=new Uint8Array(kF),rF=GF.compressToBuffer(KF)):IF?(KF=new ArrayBuffer(kF),iF=new Uint8Array(KF),rF=GF.compressToBuffer(iF)):(KF=Buffer.alloc(kF),rF=GF.compressToBuffer(KF)),!KF.slice){var QF=new Uint8Array(Array.prototype.slice.call(KF,0,rF));if(cF)return QF;if(IF)return QF.buffer;throw new Error("Not implemented")}return KF.slice(0,rF)}},24:(FF,cF)=>{var IF=new Array(15);function KF(FF,cF){return 506832829*FF>>>cF}function sF(FF,cF){return FF[cF]+(FF[cF+1]<<8)+(FF[cF+2]<<16)+(FF[cF+3]<<24)}function AF(FF,cF,IF){return FF[cF]===FF[IF]&&FF[cF+1]===FF[IF+1]&&FF[cF+2]===FF[IF+2]&&FF[cF+3]===FF[IF+3]}function uF(FF,cF,IF,KF,sF){return IF<=60?(KF[sF]=IF-1<<2,sF+=1):IF<256?(KF[sF]=240,KF[sF+1]=IF-1,sF+=2):(KF[sF]=244,KF[sF+1]=IF-1&255,KF[sF+2]=IF-1>>>8,sF+=3),function(FF,cF,IF,KF,sF){var AF;for(AF=0;AF<sF;AF++)IF[KF+AF]=FF[cF+AF]}(FF,cF,KF,sF,IF),sF+IF}function iF(FF,cF,IF,KF){return KF<12&&IF<2048?(FF[cF]=1+(KF-4<<2)+(IF>>>8<<5),FF[cF+1]=255&IF,cF+2):(FF[cF]=2+(KF-1<<2),FF[cF+1]=255&IF,FF[cF+2]=IF>>>8,cF+3)}function bF(FF,cF,IF,KF){for(;KF>=68;)cF=iF(FF,cF,IF,64),KF-=64;return KF>64&&(cF=iF(FF,cF,IF,60),KF-=60),iF(FF,cF,IF,KF)}function oF(FF,cF,iF,oF,rF){for(var GF=1;1<<GF<=iF&&GF<=14;)GF+=1;var kF=32-(GF-=1);"undefined"===typeof IF[GF]&&(IF[GF]=new Uint16Array(1<<GF));var QF,YF=IF[GF];for(QF=0;QF<YF.length;QF++)YF[QF]=0;var zF,BF,JF,SF,VF,tF,RF,pF,fF,MF,eF=cF+iF,DF=cF,LF=cF,CF=!0;if(iF>=15)for(zF=eF-15,JF=KF(sF(FF,cF+=1),kF);CF;){tF=32,SF=cF;do{if(BF=JF,RF=tF>>>5,tF+=1,SF=(cF=SF)+RF,cF>zF){CF=!1;break}JF=KF(sF(FF,SF),kF),VF=DF+YF[BF],YF[BF]=cF-DF}while(!AF(FF,cF,VF));if(!CF)break;rF=uF(FF,LF,cF-LF,oF,rF);do{for(pF=cF,fF=4;cF+fF<eF&&FF[cF+fF]===FF[VF+fF];)fF+=1;if(cF+=fF,rF=bF(oF,rF,pF-VF,fF),LF=cF,cF>=zF){CF=!1;break}YF[KF(sF(FF,cF-1),kF)]=cF-1-DF,VF=DF+YF[MF=KF(sF(FF,cF),kF)],YF[MF]=cF-DF}while(AF(FF,cF,VF));if(!CF)break;JF=KF(sF(FF,cF+=1),kF)}return LF<eF&&(rF=uF(FF,LF,eF-LF,oF,rF)),rF}function rF(FF){this.array=FF}rF.prototype.maxCompressedLength=function(){var FF=this.array.length;return 32+FF+Math.floor(FF/6)},rF.prototype.compressToBuffer=function(FF){var cF,IF=this.array,KF=IF.length,sF=0,AF=0;for(AF=function(FF,cF,IF){do{cF[IF]=127&FF,(FF>>>=7)>0&&(cF[IF]+=128),IF+=1}while(FF>0);return IF}(KF,FF,AF);sF<KF;)AF=oF(IF,sF,cF=Math.min(KF-sF,65536),FF,AF),sF+=cF;return AF},cF.b=rF},18:(FF,cF)=>{var IF=[0,255,65535,16777215,4294967295];function KF(FF,cF,IF,KF,sF){var AF;for(AF=0;AF<sF;AF++)IF[KF+AF]=FF[cF+AF]}function sF(FF,cF,IF,KF){var sF;for(sF=0;sF<KF;sF++)FF[cF+sF]=FF[cF-IF+sF]}function AF(FF){this.array=FF,this.pos=0}AF.prototype.readUncompressedLength=function(){for(var FF,cF,IF=0,KF=0;KF<32&&this.pos<this.array.length;){if(FF=this.array[this.pos],this.pos+=1,(cF=127&FF)<<KF>>>KF!==cF)return-1;if(IF|=cF<<KF,FF<128)return IF;KF+=7}return-1},AF.prototype.uncompressToBuffer=function(FF){for(var cF,AF,uF,iF,bF=this.array,oF=bF.length,rF=this.pos,GF=0;rF<bF.length;)if(cF=bF[rF],rF+=1,0===(3&cF)){if((AF=1+(cF>>>2))>60){if(rF+3>=oF)return!1;uF=AF-60,AF=1+((AF=bF[rF]+(bF[rF+1]<<8)+(bF[rF+2]<<16)+(bF[rF+3]<<24))&IF[uF]),rF+=uF}if(rF+AF>oF)return!1;KF(bF,rF,FF,GF,AF),rF+=AF,GF+=AF}else{switch(3&cF){case 1:AF=4+(cF>>>2&7),iF=bF[rF]+(cF>>>5<<8),rF+=1;break;case 2:if(rF+1>=oF)return!1;AF=1+(cF>>>2),iF=bF[rF]+(bF[rF+1]<<8),rF+=2;break;case 3:if(rF+3>=oF)return!1;AF=1+(cF>>>2),iF=bF[rF]+(bF[rF+1]<<8)+(bF[rF+2]<<16)+(bF[rF+3]<<24),rF+=4}if(0===iF||iF>GF)return!1;sF(FF,GF,iF,AF),GF+=AF}return!0},cF.e=AF}},cF={};var IF=function IF(KF){var sF=cF[KF];if(void 0!==sF)return sF.exports;var AF=cF[KF]={exports:{}};return FF[KF](AF,AF.exports,IF),AF.exports}(10);function KF(FF){const cF=(new TextEncoder).encode(FF);return{bytes:(0,IF.c)(cF),inflatedBytes:cF.byteLength}}const sF=self;self.onmessage=FF=>{const{id:cF,text:IF}=FF.data,AF={id:cF,...KF(IF)};sF.postMessage(AF,[AF.bytes.buffer])}})();', "Worker", void 0, IF.p + "replayDomChunk.worker.0c2aab0d.worker.js")
    }
    class uF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = FF, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(FF) {
        return new Promise(((cF, IF) => {
          var KF;
          const sF = null !== (KF = this.worker) && void 0 !== KF ? KF : this.start();
          if (null === sF) return void IF(this.failure);
          const AF = this.nextId++;
          this.waiting.set(AF, {
            resolve: cF,
            reject: IF
          });
          const uF = {
            id: AF,
            text: FF
          };
          sF.postMessage(uF), this.watchdog ??= this.startWatchdog()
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
          this.worker = new AF
        } catch (FF) {
          return this.broke(`didn't start: ${String(FF)}`), null
        }
        return this.worker.onmessage = FF => {
          const {
            id: cF,
            bytes: IF,
            inflatedBytes: KF
          } = FF.data, sF = this.waiting.get(cF);
          this.waiting.delete(cF), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === sF || void 0 === sF || sF.resolve({
            bytes: IF,
            inflatedBytes: KF
          })
        }, this.worker.onerror = FF => {
          this.broke(FF.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const FF = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - FF > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(FF) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${FF}`), this.fail(new Error(`page recording worker failed: ${FF}`))
      }
      fail(FF) {
        var cF;
        this.failure ??= FF, this.stopWatchdog(), null === (cF = this.worker) || void 0 === cF || cF.terminate(), this.worker = null;
        for (const {
            reject: IF
          }
          of this.waiting.values()) IF(FF);
        this.waiting.clear()
      }
    }
  },
  42880: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(42886);

    function sF(FF) {
      const cF = (new TextEncoder).encode(FF);
      return {
        bytes: (0, KF.c)(cF),
        inflatedBytes: cF.byteLength
      }
    }
  },
  42909: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    const KF = 20;
    let sF = Date.now() - performance.now();

    function AF() {
      const FF = performance.now(),
        cF = Date.now();
      return Math.abs(cF - (FF + sF)) > KF && (sF = cF - FF), FF + sF
    }
  },
  42915: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    var KF = IF(42919),
      sF = IF(1400);

    function AF() {
      return {
        segmentUploadUrl: `${sF.clientSideServerUrls.indexUrl}${KF.o}`,
        manifestUrl: `${sF.clientSideServerUrls.indexUrl}${KF.m}`
      }
    }
  },
  42927: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      g: () => uF,
      h: () => AF
    });
    var KF = IF(1930);
    const sF = 32768;

    function AF(FF) {
      return (new TextEncoder).encode(FF).byteLength
    }
    const uF = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(FF, cF, IF, sF) {
        if (this.inFlightBytes + IF > 49152) return await fetch(FF, cF);
        this.inFlightBytes += IF, this.countLabel(sF, 1);
        const AF = () => {
          this.inFlightBytes -= IF, this.countLabel(sF, -1)
        };
        let uF;
        try {
          uF = await fetch(FF, {
            ...cF,
            keepalive: !0
          })
        } catch (bF) {
          var iF;
          if (AF(), null !== (iF = cF.signal) && void 0 !== iF && iF.aborted || (0, KF.b)()) throw bF;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", bF), await fetch(FF, cF)
        }
        return AF(), uF
      }
      isInFlight(FF) {
        var cF;
        return (null !== (cF = this.inFlightLabels.get(FF)) && void 0 !== cF ? cF : 0) > 0
      }
      sendBeacon(FF, cF) {
        const IF = AF(cF);
        return !(this.inFlightBytes + IF > 57344) && this.beaconSent(navigator.sendBeacon(FF, new Blob([cF], {
          type: "text/plain"
        })), IF)
      }
      sendUploadBeacon(FF, cF, IF) {
        return !(this.inFlightBytes + IF > 40960) && this.beaconSent(navigator.sendBeacon(FF, cF), IF)
      }
      countLabel(FF, cF) {
        var IF;
        void 0 !== FF && this.inFlightLabels.set(FF, (null !== (IF = this.inFlightLabels.get(FF)) && void 0 !== IF ? IF : 0) + cF)
      }
      beaconSent(FF, cF) {
        return FF && (this.inFlightBytes += cF, setTimeout((() => {
          this.inFlightBytes -= cF
        }), 1e4)), FF
      }
    }
  },
  42932: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF
    });
    var KF = IF(42927),
      sF = IF(1413);
    const AF = 6e4;
    async function uF(FF, cF) {
      const IF = JSON.stringify(cF);
      try {
        const cF = await KF.g.fetch(FF, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: IF,
          signal: (0, sF.A)(AF)
        }, (0, KF.h)(IF));
        return await async function(FF) {
          if (!FF.ok) return 413 === FF.status ? "refused" : "retryLater";
          const cF = await FF.json();
          return "rejected" in cF ? (console.warn(`Session replay manifest refused: ${cF.reason}`), cF.retryable ? "retryLater" : "refused") : "uploaded"
        }(cF)
      } catch (uF) {
        return console.warn("Session replay manifest upload failed.", uF), "retryLater"
      }
    }
  },
  42935: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      f: () => bF
    });
    var KF = IF(42927);
    const sF = 16384,
      AF = 100,
      uF = (0, KF.h)(',"domSegments":[]');

    function iF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sF;
      const {
        domSegments: iF,
        ...bF
      } = FF.manifest, oF = () => ({
        ...FF,
        manifest: {
          ...bF,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), rF = (0, KF.h)(JSON.stringify(oF())), GF = [];
      let kF = {
          request: oF(),
          items: []
        },
        QF = rF;
      const YF = (FF, cF) => {
          var IF;
          return "domSegments" === cF ? null !== (IF = FF.manifest.domSegments) && void 0 !== IF ? IF : [] : "creatorGrants" === cF ? FF.creatorGrants : FF.manifest[cF]
        },
        zF = (FF, cF, IF) => IF + (FF.length > 0 ? 1 : "domSegments" === cF.list ? uF : 0);
      for (const sF of cF) {
        const FF = (0, KF.h)(JSON.stringify(sF.value));
        let cF = YF(kF.request, sF.list);
        kF.items.length > 0 && (QF + zF(cF, sF, FF) > IF || cF.length >= AF) && (GF.push(kF), kF = {
          request: oF(),
          items: []
        }, QF = rF, cF = YF(kF.request, sF.list)), QF += zF(cF, sF, FF), "domSegments" === sF.list && (kF.request.manifest.domSegments = cF), cF.push(sF.value), kF.items.push(sF)
      }
      return GF.push(kF), GF
    }

    function bF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF;
      return iF(FF, function(FF) {
        var cF;
        return [...FF.creatorGrants.map((FF => ({
          list: "creatorGrants",
          value: FF
        }))), ...FF.manifest.games.map((FF => ({
          list: "games",
          value: FF
        }))), ...FF.manifest.videoSegments.map((FF => ({
          list: "videoSegments",
          value: FF
        }))), ...FF.manifest.telemetrySegments.map((FF => ({
          list: "telemetrySegments",
          value: FF
        }))), ...(null !== (cF = FF.manifest.domSegments) && void 0 !== cF ? cF : []).map((FF => ({
          list: "domSegments",
          value: FF
        })))]
      }(FF), cF).map((FF => {
        let {
          request: cF
        } = FF;
        return cF
      }))
    }
  },
  42950: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    class KF extends Error {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(FF), this.status = cF, this.storageCode = IF
      }
    }
  },
  42919: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      i: () => bF,
      m: () => sF,
      n: () => AF,
      o: () => KF,
      r: () => uF
    });
    const KF = "/index/replay/segment-upload-url",
      sF = "/index/replay/manifest";
    const AF = 65536;

    function uF(FF) {
      return {
        count: Math.ceil(FF.segmentDurationMs / FF.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * FF.bitrate / 8 * (FF.partDurationMs / 1e3)) + 32768
      }
    }
    const iF = 24576,
      bF = (Math.ceil(iF / 3), 432e5)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);