export const id = 289;
export const ids = [289];
export const modules = {
  42025: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => vC
    });
    var oC = lC(5759);
    const aC = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];

    function PC(CC) {
      return new Promise(((DC, lC) => {
        CC.onsuccess = () => {
          DC(CC.result)
        }, CC.onerror = () => {
          lC(CC.error)
        }
      }))
    }

    function AC(CC) {
      return new Promise(((DC, lC) => {
        CC.oncomplete = () => {
          DC()
        }, CC.onerror = () => {
          lC(CC.error)
        }, CC.onabort = () => {
          var DC;
          lC(null !== (DC = CC.error) && void 0 !== DC ? DC : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function KC(CC) {
      return IDBKeyRange.bound([CC], [CC, []])
    }

    function LC(CC, DC) {
      return IDBKeyRange.bound([CC, DC], [CC, DC, []])
    }
    class vC {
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
      putRecording(CC) {
        this.write(["recordings"], (DC => {
          DC.objectStore("recordings").put(CC)
        }))
      }
      putVideoSequence(CC, DC, lC) {
        this.write(["recordings", "videoSequences"], (oC => {
          oC.objectStore("recordings").put(CC), oC.objectStore("videoSequences").put({
            recordingId: CC.recordingId,
            segmentId: DC,
            sequence: lC
          })
        }))
      }
      appendVideo(CC, DC) {
        this.write(["videoHeaders", "videoChunks"], (lC => {
          lC.objectStore("videoHeaders").put(CC);
          const oC = lC.objectStore("videoChunks");
          for (const CC of DC) oC.put(CC)
        }))
      }
      putVideoProgress(CC, DC) {
        this.write(["videoProgress", "videoChunks"], (lC => {
          if (lC.objectStore("videoProgress").put(CC), DC > 0) {
            const {
              recordingId: oC,
              segmentId: aC
            } = CC;
            lC.objectStore("videoChunks").delete(IDBKeyRange.bound([oC, aC, 0], [oC, aC, DC], !1, !0))
          }
        }))
      }
      removeVideoChunks(CC, DC) {
        this.write(["videoChunks"], (lC => {
          lC.objectStore("videoChunks").delete(LC(CC, DC))
        }))
      }
      removeVideo(CC, DC) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (lC => {
          lC.objectStore("videoHeaders").delete([CC, DC]), lC.objectStore("videoChunks").delete(LC(CC, DC)), lC.objectStore("videoSequences").delete([CC, DC]), lC.objectStore("videoProgress").delete([CC, DC])
        }))
      }
      putTelemetry(CC) {
        this.write(["telemetry"], (DC => {
          DC.objectStore("telemetry").put(CC)
        }))
      }
      removeTelemetry(CC, DC) {
        this.write(["telemetry"], (lC => {
          lC.objectStore("telemetry").delete([CC, DC])
        }))
      }
      putDom(CC) {
        this.write(["dom"], (DC => {
          DC.objectStore("dom").put(CC)
        }))
      }
      queueDom(CC, DC, lC) {
        this.write(["recordings", "dom", "domTail"], (oC => {
          oC.objectStore("recordings").put(CC), oC.objectStore("dom").put(DC), oC.objectStore("domTail").delete(LC(DC.recordingId, lC))
        }), (oC => {
          console.warn(`Session replay couldn't journal page recording chunk ${DC.sequence}; a closing tab may lose it.`, oC), this.write(["recordings", "domTail"], (oC => {
            oC.objectStore("recordings").put(CC), oC.objectStore("domTail").delete(LC(DC.recordingId, lC))
          }))
        }))
      }
      putDomTail(CC) {
        this.tailRecordings.add(CC.recordingId), this.write(["domTail"], (DC => {
          DC.objectStore("domTail").put(CC)
        }))
      }
      removeDomTail(CC, DC) {
        this.write(["domTail"], (lC => {
          lC.objectStore("domTail").delete(LC(CC, DC))
        }))
      }
      removeDom(CC, DC) {
        this.write(["dom"], (lC => {
          lC.objectStore("dom").delete([CC, DC])
        }))
      }
      async listRecordings() {
        const CC = await this.open();
        return await PC(CC.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(CC) {
        const DC = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
          lC = KC(CC.recordingId),
          oC = CC => PC(DC.objectStore(CC).getAll(lC)),
          [aC, AC, LC, vC, bC, cC, hC] = await Promise.all([oC("videoHeaders"), oC("videoChunks"), oC("videoSequences"), oC("videoProgress"), oC("telemetry"), oC("dom"), oC("domTail")]);
        return {
          recording: CC,
          telemetry: bC,
          dom: cC,
          domTails: hC,
          video: aC.map((CC => {
            var DC, lC, oC;
            return {
              header: CC,
              sequence: null !== (DC = null === (lC = LC.find((DC => DC.segmentId === CC.segmentId))) || void 0 === lC ? void 0 : lC.sequence) && void 0 !== DC ? DC : null,
              progress: null !== (oC = vC.find((DC => DC.segmentId === CC.segmentId))) && void 0 !== oC ? oC : null,
              chunks: AC.filter((DC => DC.segmentId === CC.segmentId))
            }
          }))
        }
      }
      async deleteRecording(CC) {
        const DC = (await this.open()).transaction([...aC], "readwrite");
        DC.objectStore("recordings").delete(CC);
        for (const lC of aC.slice(1)) DC.objectStore(lC).delete(KC(CC));
        await AC(DC)
      }
      async forgetSent(CC, DC) {
        const lC = (await this.open()).transaction([...aC], "readwrite"),
          {
            recordingId: oC
          } = CC;
        lC.objectStore("recordings").put(CC);
        for (const aC of DC.videoSegmentIds) lC.objectStore("videoHeaders").delete([oC, aC]), lC.objectStore("videoChunks").delete(LC(oC, aC)), lC.objectStore("videoSequences").delete([oC, aC]), lC.objectStore("videoProgress").delete([oC, aC]);
        for (const aC of DC.telemetrySequences) lC.objectStore("telemetry").delete([oC, aC]);
        for (const aC of DC.domSequences) lC.objectStore("dom").delete([oC, aC]);
        for (const aC of DC.domTailChunks) lC.objectStore("domTail").delete(LC(oC, aC));
        await AC(lC)
      }
      write(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CC => {
          this.fail(CC)
        };
        if (this.failed) return;
        const oC = oC => {
          try {
            var aC;
            const PC = oC.transaction(CC, "readwrite");
            DC(PC), null === (aC = PC.commit) || void 0 === aC || aC.call(PC), AC(PC).catch(lC)
          } catch (PC) {
            lC(PC)
          }
        };
        null === this.db ? this.open().then(oC, (CC => {
          this.fail(CC)
        })) : oC(this.db)
      }
      fail(CC) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", CC), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const CC = CC => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", CC)
        };
        try {
          const DC = this.db.transaction(["domTail"], "readwrite");
          for (const CC of this.tailRecordings) DC.objectStore("domTail").delete(KC(CC));
          AC(DC).catch(CC)
        } catch (DC) {
          CC(DC)
        }
      }
      open() {
        return this.opening ??= new Promise(((CC, DC) => {
          const lC = indexedDB.open(oC.l, 4);
          lC.onupgradeneeded = CC => {
            const DC = lC.result;
            CC.oldVersion < 1 && (DC.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), DC.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), DC.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), DC.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), DC.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), CC.oldVersion < 2 && DC.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), CC.oldVersion < 3 && DC.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), DC.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            })
          };
          let aC = !1;
          lC.onblocked = () => {
            aC = !0, DC(new Error("An older tab holds the upload journal at an earlier version"))
          }, lC.onsuccess = () => {
            aC ? lC.result.close() : (this.db = lC.result, this.db.onversionchange = () => {
              var CC;
              this.dropTails(), null === (CC = this.db) || void 0 === CC || CC.close(), this.db = null, this.opening = null
            }, CC(lC.result))
          }, lC.onerror = () => {
            DC(lC.error)
          }
        })), this.opening
      }
    }
  },
  41991: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => LC,
      e: () => PC,
      i: () => KC
    });
    var oC = lC(41986);
    const aC = new TextEncoder;

    function PC(CC, DC) {
      return new Blob([aC.encode(`${JSON.stringify(CC)}\n`), DC], {
        type: "text/plain"
      })
    }
    class AC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = CC, this.relay = DC, this.nowMs = lC, this.refused = !1, this.skipUntilMs = 0
      }
      async send(CC, DC, lC, aC, AC) {
        if (this.goesDirect(DC, lC)) return null;
        const KC = PC({
            token: this.token,
            contentType: lC,
            target: CC
          }, DC),
          LC = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: KC,
            signal: aC
          };
        let vC;
        try {
          const CC = DC.byteLength <= oC.d ? await oC.f.fetch(this.relay.url, LC, KC.size, lC) : await fetch(this.relay.url, LC);
          if (!CC.ok) throw new Error(`HTTP ${CC.status}`);
          if (vC = await CC.json(), "refused" !== vC.outcome && ("forwarded" !== vC.outcome || !Number.isInteger(vC.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(vC)}`)
        } catch (bC) {
          if (!0 === (null === AC || void 0 === AC ? void 0 : AC.aborted)) throw bC;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", bC), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === vC.outcome ? (console.info(`Session replay's part joiner refused to relay (${vC.reason}); uploading straight to storage.`), this.refused = !0, null) : vC.status
      }
      beacon(CC, DC, lC, oC) {
        if (this.goesDirect(DC, lC)) return null;
        const aC = PC({
          token: this.token,
          contentType: lC,
          target: CC
        }, DC);
        return oC.sendUploadBeacon(this.relay.url, aC, aC.size)
      }
      goesDirect(CC, DC) {
        return this.refused || this.nowMs() < this.skipUntilMs || CC.byteLength > this.relay.maxBytes || "video/mp4" === DC
      }
    }

    function KC(CC) {
      return void 0 === (null === CC || void 0 === CC ? void 0 : CC.relay) ? null : new AC(CC.token, CC.relay)
    }
    class LC {
      constructor() {
        this.relays = new Map
      }
      for (CC) {
        let DC = this.relays.get(CC.recordingId);
        return void 0 === DC && (DC = KC(CC.partJoiner), this.relays.set(CC.recordingId, DC)), DC
      }
    }
  },
  42013: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => QC,
      e: () => kC,
      i: () => LC
    });
    var oC = lC(41986),
      aC = lC(1331),
      PC = lC(41993);
    const AC = 1024;

    function KC(CC) {
      return 6e4 + Math.ceil(CC / 16384 * 1e3)
    }

    function LC(CC, DC, lC) {
      const aC = new FormData;
      let PC = DC.byteLength + AC;
      for (const [AC, KC] of Object.entries(CC.fields)) aC.append(AC, KC), PC += (0, oC.j)(AC) + (0, oC.j)(KC);
      return aC.append("file", new Blob([DC], {
        type: lC
      })), {
        form: aC,
        byteLength: PC
      }
    }

    function vC(CC, DC, lC) {
      return new PC.d(`Segment ${CC} failed with ${DC}${null===lC?"":` (${lC})`}`, DC, lC)
    }

    function bC(CC) {
      if (CC < 200 || CC > 299) throw vC("POST", CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function cC(CC, DC) {
      if ((CC < 200 || CC > 299) && (!DC || 412 !== CC)) throw vC("PUT", CC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function hC(CC) {
      var DC, lC;
      if (CC.ok) return null;
      let oC;
      try {
        oC = await CC.text()
      } catch (aC) {
        return console.warn("Session replay couldn't read storage's error answer", aC), null
      }
      return null !== (DC = null === (lC = /<Code>([^<]+)<\/Code>/.exec(oC)) || void 0 === lC ? void 0 : lC[1]) && void 0 !== DC ? DC : null
    }
    class kC {
      constructor(CC) {
        var DC;
        let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = CC, this.deadline = void 0, this.relay = void 0, this.deadline = lC.deadline, this.relay = null !== (DC = lC.relay) && void 0 !== DC ? DC : null
      }
      requestPutUrl(CC) {
        return this.presign(CC)
      }
      requestPostTargets(CC) {
        return this.presign(CC)
      }
      async presign(CC) {
        const DC = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(CC),
          signal: this.signal(6e4)
        });
        if (!DC.ok) throw new PC.d(`Segment presign failed with ${DC.status}`, DC.status);
        return await DC.json()
      }
      async put(CC, DC, lC, aC) {
        const PC = await this.sendThroughRelay({
          method: "PUT",
          url: CC,
          ifNoneMatch: aC
        }, DC, lC);
        if (null !== PC) return void cC(PC, aC);
        const AC = {
            method: "PUT",
            headers: {
              "Content-Type": lC,
              ...aC ? {
                "If-None-Match": "*"
              } : {}
            },
            body: DC,
            signal: this.signal(KC(DC.byteLength))
          },
          LC = DC.byteLength <= oC.d ? await oC.f.fetch(CC, AC, DC.byteLength, lC) : await fetch(CC, AC);
        cC(LC.status, aC, await hC(LC))
      }
      async post(CC, DC, lC) {
        const aC = await this.sendThroughRelay({
          method: "POST",
          url: CC.url,
          fields: CC.fields
        }, DC, lC);
        if (null !== aC) return void bC(aC);
        const {
          form: PC,
          byteLength: AC
        } = LC(CC, DC, lC), vC = {
          method: "POST",
          body: PC,
          signal: this.signal(KC(AC))
        }, cC = AC <= oC.d ? await oC.f.fetch(CC.url, vC, AC, lC) : await fetch(CC.url, vC);
        bC(cC.status, await hC(cC))
      }
      async sendThroughRelay(CC, DC, lC) {
        return null === this.relay ? null : await this.relay.send(CC, DC, lC, this.signal(KC(DC.byteLength)), this.deadline)
      }
      signal(CC) {
        const DC = (0, aC.u)(CC);
        return void 0 === this.deadline ? DC : (0, aC.m)([this.deadline, DC])
      }
    }
    class QC {
      async requestPutUrl(CC) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(CC) {
        return {
          targets: Array.from({
            length: CC.parts.count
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
  41974: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC
    });
    var oC = lC(37970),
      aC = lC.n(oC);

    function PC() {
      return aC()('(()=>{var CC={14:(CC,DC,lC)=>{function oC(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function aC(CC){return CC instanceof Uint8Array&&(!oC()||!Buffer.isBuffer(CC))}function PC(CC){return CC instanceof ArrayBuffer}function AC(CC){return!!oC()&&Buffer.isBuffer(CC)}var KC=lC(19).b,LC=lC(24).d,vC="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";DC.b=function(CC){if(!aC(CC)&&!PC(CC)&&!AC(CC))throw new TypeError(vC);var DC=!1,lC=!1;aC(CC)?DC=!0:PC(CC)&&(lC=!0,CC=new Uint8Array(CC));var oC,KC,bC,cC=new LC(CC),hC=cC.maxCompressedLength();if(DC?(oC=new Uint8Array(hC),bC=cC.compressToBuffer(oC)):lC?(oC=new ArrayBuffer(hC),KC=new Uint8Array(oC),bC=cC.compressToBuffer(KC)):(oC=Buffer.alloc(hC),bC=cC.compressToBuffer(oC)),!oC.slice){var kC=new Uint8Array(Array.prototype.slice.call(oC,0,bC));if(DC)return kC;if(lC)return kC.buffer;throw new Error("Not implemented")}return oC.slice(0,bC)}},24:(CC,DC)=>{var lC=new Array(15);function oC(CC,DC){return 506832829*CC>>>DC}function aC(CC,DC){return CC[DC]+(CC[DC+1]<<8)+(CC[DC+2]<<16)+(CC[DC+3]<<24)}function PC(CC,DC,lC){return CC[DC]===CC[lC]&&CC[DC+1]===CC[lC+1]&&CC[DC+2]===CC[lC+2]&&CC[DC+3]===CC[lC+3]}function AC(CC,DC,lC,oC,aC){return lC<=60?(oC[aC]=lC-1<<2,aC+=1):lC<256?(oC[aC]=240,oC[aC+1]=lC-1,aC+=2):(oC[aC]=244,oC[aC+1]=lC-1&255,oC[aC+2]=lC-1>>>8,aC+=3),function(CC,DC,lC,oC,aC){var PC;for(PC=0;PC<aC;PC++)lC[oC+PC]=CC[DC+PC]}(CC,DC,oC,aC,lC),aC+lC}function KC(CC,DC,lC,oC){return oC<12&&lC<2048?(CC[DC]=1+(oC-4<<2)+(lC>>>8<<5),CC[DC+1]=255&lC,DC+2):(CC[DC]=2+(oC-1<<2),CC[DC+1]=255&lC,CC[DC+2]=lC>>>8,DC+3)}function LC(CC,DC,lC,oC){for(;oC>=68;)DC=KC(CC,DC,lC,64),oC-=64;return oC>64&&(DC=KC(CC,DC,lC,60),oC-=60),KC(CC,DC,lC,oC)}function vC(CC,DC,KC,vC,bC){for(var cC=1;1<<cC<=KC&&cC<=14;)cC+=1;var hC=32-(cC-=1);"undefined"===typeof lC[cC]&&(lC[cC]=new Uint16Array(1<<cC));var kC,QC=lC[cC];for(kC=0;kC<QC.length;kC++)QC[kC]=0;var rC,yC,iC,XC,RC,EC,xC,nC,wC,uC,jC=DC+KC,SC=DC,BC=DC,sC=!0;if(KC>=15)for(rC=jC-15,iC=oC(aC(CC,DC+=1),hC);sC;){EC=32,XC=DC;do{if(yC=iC,xC=EC>>>5,EC+=1,XC=(DC=XC)+xC,DC>rC){sC=!1;break}iC=oC(aC(CC,XC),hC),RC=SC+QC[yC],QC[yC]=DC-SC}while(!PC(CC,DC,RC));if(!sC)break;bC=AC(CC,BC,DC-BC,vC,bC);do{for(nC=DC,wC=4;DC+wC<jC&&CC[DC+wC]===CC[RC+wC];)wC+=1;if(DC+=wC,bC=LC(vC,bC,nC-RC,wC),BC=DC,DC>=rC){sC=!1;break}QC[oC(aC(CC,DC-1),hC)]=DC-1-SC,RC=SC+QC[uC=oC(aC(CC,DC),hC)],QC[uC]=DC-SC}while(PC(CC,DC,RC));if(!sC)break;iC=oC(aC(CC,DC+=1),hC)}return BC<jC&&(bC=AC(CC,BC,jC-BC,vC,bC)),bC}function bC(CC){this.array=CC}bC.prototype.maxCompressedLength=function(){var CC=this.array.length;return 32+CC+Math.floor(CC/6)},bC.prototype.compressToBuffer=function(CC){var DC,lC=this.array,oC=lC.length,aC=0,PC=0;for(PC=function(CC,DC,lC){do{DC[lC]=127&CC,(CC>>>=7)>0&&(DC[lC]+=128),lC+=1}while(CC>0);return lC}(oC,CC,PC);aC<oC;)PC=vC(lC,aC,DC=Math.min(oC-aC,65536),CC,PC),aC+=DC;return PC},DC.d=bC},19:(CC,DC)=>{var lC=[0,255,65535,16777215,4294967295];function oC(CC,DC,lC,oC,aC){var PC;for(PC=0;PC<aC;PC++)lC[oC+PC]=CC[DC+PC]}function aC(CC,DC,lC,oC){var aC;for(aC=0;aC<oC;aC++)CC[DC+aC]=CC[DC-lC+aC]}function PC(CC){this.array=CC,this.pos=0}PC.prototype.readUncompressedLength=function(){for(var CC,DC,lC=0,oC=0;oC<32&&this.pos<this.array.length;){if(CC=this.array[this.pos],this.pos+=1,(DC=127&CC)<<oC>>>oC!==DC)return-1;if(lC|=DC<<oC,CC<128)return lC;oC+=7}return-1},PC.prototype.uncompressToBuffer=function(CC){for(var DC,PC,AC,KC,LC=this.array,vC=LC.length,bC=this.pos,cC=0;bC<LC.length;)if(DC=LC[bC],bC+=1,0===(3&DC)){if((PC=1+(DC>>>2))>60){if(bC+3>=vC)return!1;AC=PC-60,PC=1+((PC=LC[bC]+(LC[bC+1]<<8)+(LC[bC+2]<<16)+(LC[bC+3]<<24))&lC[AC]),bC+=AC}if(bC+PC>vC)return!1;oC(LC,bC,CC,cC,PC),bC+=PC,cC+=PC}else{switch(3&DC){case 1:PC=4+(DC>>>2&7),KC=LC[bC]+(DC>>>5<<8),bC+=1;break;case 2:if(bC+1>=vC)return!1;PC=1+(DC>>>2),KC=LC[bC]+(LC[bC+1]<<8),bC+=2;break;case 3:if(bC+3>=vC)return!1;PC=1+(DC>>>2),KC=LC[bC]+(LC[bC+1]<<8)+(LC[bC+2]<<16)+(LC[bC+3]<<24),bC+=4}if(0===KC||KC>cC)return!1;aC(CC,cC,KC,PC),cC+=PC}return!0},DC.b=PC}},DC={};var lC=function lC(oC){var aC=DC[oC];if(void 0!==aC)return aC.exports;var PC=DC[oC]={exports:{}};return CC[oC](PC,PC.exports,lC),PC.exports}(14);function oC(CC){const DC=(new TextEncoder).encode(CC);return{bytes:(0,lC.b)(DC),inflatedBytes:DC.byteLength}}const aC=self;self.onmessage=CC=>{const{id:DC,text:lC}=CC.data,PC={id:DC,...oC(lC)};aC.postMessage(PC,[PC.bytes.buffer])}})();', "Worker", void 0, lC.p + "replayDomChunk.worker.bf4f85dc.worker.js")
    }
    class AC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = CC, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(CC) {
        return new Promise(((DC, lC) => {
          var oC;
          const aC = null !== (oC = this.worker) && void 0 !== oC ? oC : this.start();
          if (null === aC) return void lC(this.failure);
          const PC = this.nextId++;
          this.waiting.set(PC, {
            resolve: DC,
            reject: lC
          });
          const AC = {
            id: PC,
            text: CC
          };
          aC.postMessage(AC), this.watchdog ??= this.startWatchdog()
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
          this.worker = new PC
        } catch (CC) {
          return this.broke(`didn't start: ${String(CC)}`), null
        }
        return this.worker.onmessage = CC => {
          const {
            id: DC,
            bytes: lC,
            inflatedBytes: oC
          } = CC.data, aC = this.waiting.get(DC);
          this.waiting.delete(DC), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === aC || void 0 === aC || aC.resolve({
            bytes: lC,
            inflatedBytes: oC
          })
        }, this.worker.onerror = CC => {
          this.broke(CC.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const CC = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - CC > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(CC) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${CC}`), this.fail(new Error(`page recording worker failed: ${CC}`))
      }
      fail(CC) {
        var DC;
        this.failure ??= CC, this.stopWatchdog(), null === (DC = this.worker) || void 0 === DC || DC.terminate(), this.worker = null;
        for (const {
            reject: lC
          }
          of this.waiting.values()) lC(CC);
        this.waiting.clear()
      }
    }
  },
  41957: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    var oC = lC(41961);

    function aC(CC) {
      const DC = (new TextEncoder).encode(CC);
      return {
        bytes: (0, oC.e)(DC),
        inflatedBytes: DC.byteLength
      }
    }
  },
  41995: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC
    });
    const oC = 20;
    let aC = Date.now() - performance.now();

    function PC() {
      const CC = performance.now(),
        DC = Date.now();
      return Math.abs(DC - (CC + aC)) > oC && (aC = DC - CC), CC + aC
    }
  },
  41976: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC
    });
    var oC = lC(41980),
      aC = lC(1321);

    function PC() {
      return {
        segmentUploadUrl: `${aC.clientSideServerUrls.indexUrl}${oC.i}`,
        manifestUrl: `${aC.clientSideServerUrls.indexUrl}${oC.f}`
      }
    }
  },
  41986: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      f: () => PC,
      j: () => aC
    });
    const oC = 32768;

    function aC(CC) {
      return (new TextEncoder).encode(CC).byteLength
    }
    const PC = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(CC, DC, lC, oC) {
        if (this.inFlightBytes + lC > 49152) return await fetch(CC, DC);
        this.inFlightBytes += lC, this.countLabel(oC, 1);
        const aC = () => {
          this.inFlightBytes -= lC, this.countLabel(oC, -1)
        };
        let PC;
        try {
          PC = await fetch(CC, {
            ...DC,
            keepalive: !0
          })
        } catch (KC) {
          var AC;
          if (aC(), null !== (AC = DC.signal) && void 0 !== AC && AC.aborted) throw KC;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", KC), await fetch(CC, DC)
        }
        return aC(), PC
      }
      isInFlight(CC) {
        var DC;
        return (null !== (DC = this.inFlightLabels.get(CC)) && void 0 !== DC ? DC : 0) > 0
      }
      sendBeacon(CC, DC) {
        const lC = aC(DC);
        return !(this.inFlightBytes + lC > 57344) && this.beaconSent(navigator.sendBeacon(CC, new Blob([DC], {
          type: "text/plain"
        })), lC)
      }
      sendUploadBeacon(CC, DC, lC) {
        return !(this.inFlightBytes + lC > 40960) && this.beaconSent(navigator.sendBeacon(CC, DC), lC)
      }
      countLabel(CC, DC) {
        var lC;
        void 0 !== CC && this.inFlightLabels.set(CC, (null !== (lC = this.inFlightLabels.get(CC)) && void 0 !== lC ? lC : 0) + DC)
      }
      beaconSent(CC, DC) {
        return CC && (this.inFlightBytes += DC, setTimeout((() => {
          this.inFlightBytes -= DC
        }), 1e4)), CC
      }
    }
  },
  42003: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC
    });
    var oC = lC(41986),
      aC = lC(1331);
    const PC = 6e4;
    async function AC(CC, DC) {
      const lC = JSON.stringify(DC);
      try {
        const DC = await oC.f.fetch(CC, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: lC,
          signal: (0, aC.u)(PC)
        }, (0, oC.j)(lC));
        return await async function(CC) {
          if (!CC.ok) return 413 === CC.status ? "refused" : "retryLater";
          const DC = await CC.json();
          return "rejected" in DC ? (console.warn(`Session replay manifest refused: ${DC.reason}`), DC.retryable ? "retryLater" : "refused") : "uploaded"
        }(DC)
      } catch (AC) {
        return console.warn("Session replay manifest upload failed.", AC), "retryLater"
      }
    }
  },
  42007: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      f: () => LC
    });
    var oC = lC(41986);
    const aC = 16384,
      PC = 100,
      AC = (0, oC.j)(',"domSegments":[]');

    function KC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aC;
      const {
        domSegments: KC,
        ...LC
      } = CC.manifest, vC = () => ({
        ...CC,
        manifest: {
          ...LC,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), bC = (0, oC.j)(JSON.stringify(vC())), cC = [];
      let hC = {
          request: vC(),
          items: []
        },
        kC = bC;
      const QC = (CC, DC) => {
          var lC;
          return "domSegments" === DC ? null !== (lC = CC.manifest.domSegments) && void 0 !== lC ? lC : [] : "creatorGrants" === DC ? CC.creatorGrants : CC.manifest[DC]
        },
        rC = (CC, DC, lC) => lC + (CC.length > 0 ? 1 : "domSegments" === DC.list ? AC : 0);
      for (const aC of DC) {
        const CC = (0, oC.j)(JSON.stringify(aC.value));
        let DC = QC(hC.request, aC.list);
        hC.items.length > 0 && (kC + rC(DC, aC, CC) > lC || DC.length >= PC) && (cC.push(hC), hC = {
          request: vC(),
          items: []
        }, kC = bC, DC = QC(hC.request, aC.list)), kC += rC(DC, aC, CC), "domSegments" === aC.list && (hC.request.manifest.domSegments = DC), DC.push(aC.value), hC.items.push(aC)
      }
      return cC.push(hC), cC
    }

    function LC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aC;
      return KC(CC, function(CC) {
        var DC;
        return [...CC.creatorGrants.map((CC => ({
          list: "creatorGrants",
          value: CC
        }))), ...CC.manifest.games.map((CC => ({
          list: "games",
          value: CC
        }))), ...CC.manifest.videoSegments.map((CC => ({
          list: "videoSegments",
          value: CC
        }))), ...CC.manifest.telemetrySegments.map((CC => ({
          list: "telemetrySegments",
          value: CC
        }))), ...(null !== (DC = CC.manifest.domSegments) && void 0 !== DC ? DC : []).map((CC => ({
          list: "domSegments",
          value: CC
        })))]
      }(CC), DC).map((CC => {
        let {
          request: DC
        } = CC;
        return DC
      }))
    }
  },
  41993: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    class oC extends Error {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(CC), this.status = DC, this.storageCode = lC
      }
    }
  },
  41980: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => KC,
      f: () => aC,
      h: () => PC,
      i: () => oC,
      k: () => AC
    });
    const oC = "/index/replay/segment-upload-url",
      aC = "/index/replay/manifest";
    const PC = 65536;

    function AC(CC) {
      return {
        count: Math.ceil(CC.segmentDurationMs / CC.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * CC.bitrate / 8 * (CC.partDurationMs / 1e3)) + 32768
      }
    }
    const KC = 432e5
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);