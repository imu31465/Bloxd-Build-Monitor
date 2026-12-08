export const id = 318;
export const ids = [318];
export const modules = {
  44046: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => wP
    });
    var AP = RP(6382);
    const fP = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function sP(PP) {
      return new Promise(((JP, RP) => {
        PP.onsuccess = () => {
          JP(PP.result)
        }, PP.onerror = () => {
          RP(PP.error)
        }
      }))
    }

    function SP(PP) {
      return new Promise(((JP, RP) => {
        PP.oncomplete = () => {
          JP()
        }, PP.onerror = () => {
          RP(PP.error)
        }, PP.onabort = () => {
          var JP;
          RP(null !== (JP = PP.error) && void 0 !== JP ? JP : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function GP(PP) {
      return IDBKeyRange.bound([PP], [PP, []])
    }

    function lP(PP, JP) {
      return IDBKeyRange.bound([PP, JP], [PP, JP, []])
    }
    class wP {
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
      putRecording(PP) {
        this.write(["recordings"], (JP => {
          JP.objectStore("recordings").put(PP)
        }))
      }
      putVideoSequence(PP, JP, RP) {
        this.write(["recordings", "videoSequences"], (AP => {
          AP.objectStore("recordings").put(PP), AP.objectStore("videoSequences").put({
            recordingId: PP.recordingId,
            segmentId: JP,
            sequence: RP
          })
        }))
      }
      appendVideo(PP, JP) {
        this.write(["videoHeaders", "videoChunks"], (RP => {
          RP.objectStore("videoHeaders").put(PP);
          const AP = RP.objectStore("videoChunks");
          for (const PP of JP) AP.put(PP)
        }))
      }
      putVideoProgress(PP, JP) {
        this.write(["videoProgress", "videoChunks"], (RP => {
          if (RP.objectStore("videoProgress").put(PP), JP > 0) {
            const {
              recordingId: AP,
              segmentId: fP
            } = PP;
            RP.objectStore("videoChunks").delete(IDBKeyRange.bound([AP, fP, 0], [AP, fP, JP], !1, !0))
          }
        }))
      }
      removeVideoChunks(PP, JP) {
        this.write(["videoChunks"], (RP => {
          RP.objectStore("videoChunks").delete(lP(PP, JP))
        }))
      }
      removeVideo(PP, JP) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (RP => {
          RP.objectStore("videoHeaders").delete([PP, JP]), RP.objectStore("videoChunks").delete(lP(PP, JP)), RP.objectStore("videoSequences").delete([PP, JP]), RP.objectStore("videoProgress").delete([PP, JP])
        }))
      }
      putTelemetry(PP) {
        this.write(["telemetry"], (JP => {
          JP.objectStore("telemetry").put(PP)
        }))
      }
      removeTelemetry(PP, JP) {
        this.write(["telemetry"], (RP => {
          RP.objectStore("telemetry").delete([PP, JP])
        }))
      }
      putDom(PP) {
        this.write(["dom"], (JP => {
          JP.objectStore("dom").put(PP)
        }))
      }
      queueDom(PP, JP, RP) {
        this.write(["recordings", "dom", "domTail"], (AP => {
          AP.objectStore("recordings").put(PP), AP.objectStore("dom").put(JP), AP.objectStore("domTail").delete(lP(JP.recordingId, RP))
        }), (AP => {
          console.warn(`Session replay couldn't journal page recording chunk ${JP.sequence}; a closing tab may lose it.`, AP), this.write(["recordings", "domTail"], (AP => {
            AP.objectStore("recordings").put(PP), AP.objectStore("domTail").delete(lP(JP.recordingId, RP))
          }))
        }))
      }
      putDomTail(PP) {
        this.tailRecordings.add(PP.recordingId), this.write(["domTail"], (JP => {
          JP.objectStore("domTail").put(PP)
        }))
      }
      removeDomTail(PP, JP) {
        this.write(["domTail"], (RP => {
          RP.objectStore("domTail").delete(lP(PP, JP))
        }))
      }
      removeDom(PP, JP) {
        this.write(["dom"], (RP => {
          RP.objectStore("dom").delete([PP, JP])
        }))
      }
      putTimeline(PP) {
        this.write(["timeline"], (JP => {
          JP.objectStore("timeline").put(PP)
        }))
      }
      removeTimeline(PP, JP) {
        0 !== JP.length && this.write(["timeline"], (RP => {
          const AP = RP.objectStore("timeline");
          for (const fP of JP) AP.delete([PP, fP])
        }))
      }
      async listRecordings() {
        const PP = await this.open();
        return await sP(PP.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(PP) {
        const JP = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          RP = GP(PP.recordingId),
          AP = PP => sP(JP.objectStore(PP).getAll(RP)),
          [fP, SP, lP, wP, IP, gP, jP, vP] = await Promise.all([AP("videoHeaders"), AP("videoChunks"), AP("videoSequences"), AP("videoProgress"), AP("telemetry"), AP("dom"), AP("domTail"), AP("timeline")]);
        return {
          recording: PP,
          telemetry: IP,
          dom: gP,
          domTails: jP,
          timeline: vP,
          video: fP.map((PP => {
            var JP, RP, AP;
            return {
              header: PP,
              sequence: null !== (JP = null === (RP = lP.find((JP => JP.segmentId === PP.segmentId))) || void 0 === RP ? void 0 : RP.sequence) && void 0 !== JP ? JP : null,
              progress: null !== (AP = wP.find((JP => JP.segmentId === PP.segmentId))) && void 0 !== AP ? AP : null,
              chunks: SP.filter((JP => JP.segmentId === PP.segmentId))
            }
          }))
        }
      }
      async deleteRecording(PP) {
        const JP = (await this.open()).transaction([...fP], "readwrite");
        JP.objectStore("recordings").delete(PP);
        for (const RP of fP.slice(1)) JP.objectStore(RP).delete(GP(PP));
        await SP(JP)
      }
      async forgetSent(PP, JP) {
        const RP = (await this.open()).transaction([...fP], "readwrite"),
          {
            recordingId: AP
          } = PP;
        RP.objectStore("recordings").put(PP);
        for (const fP of JP.videoSegmentIds) RP.objectStore("videoHeaders").delete([AP, fP]), RP.objectStore("videoChunks").delete(lP(AP, fP)), RP.objectStore("videoSequences").delete([AP, fP]), RP.objectStore("videoProgress").delete([AP, fP]);
        for (const fP of JP.telemetrySequences) RP.objectStore("telemetry").delete([AP, fP]);
        for (const fP of JP.domSequences) RP.objectStore("dom").delete([AP, fP]);
        for (const fP of JP.domTailChunks) RP.objectStore("domTail").delete(lP(AP, fP));
        for (const fP of JP.timelineUuids) RP.objectStore("timeline").delete([AP, fP]);
        await SP(RP)
      }
      write(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : PP => {
          this.fail(PP)
        };
        if (this.failed) return;
        const AP = AP => {
          try {
            var fP;
            const sP = AP.transaction(PP, "readwrite");
            JP(sP), null === (fP = sP.commit) || void 0 === fP || fP.call(sP), SP(sP).catch(RP)
          } catch (sP) {
            RP(sP)
          }
        };
        null === this.db ? this.open().then(AP, (PP => {
          this.fail(PP)
        })) : AP(this.db)
      }
      fail(PP) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", PP), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const PP = PP => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", PP)
        };
        try {
          const JP = this.db.transaction(["domTail"], "readwrite");
          for (const PP of this.tailRecordings) JP.objectStore("domTail").delete(GP(PP));
          SP(JP).catch(PP)
        } catch (JP) {
          PP(JP)
        }
      }
      open() {
        return this.opening ??= new Promise(((PP, JP) => {
          const RP = indexedDB.open(AP.i, 5);
          RP.onupgradeneeded = PP => {
            const JP = RP.result;
            PP.oldVersion < 1 && (JP.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), JP.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), JP.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), JP.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), JP.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), PP.oldVersion < 2 && JP.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), PP.oldVersion < 3 && JP.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), PP.oldVersion < 4 && JP.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), JP.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let fP = !1;
          RP.onblocked = () => {
            fP = !0, JP(new Error("An older tab holds the upload journal at an earlier version"))
          }, RP.onsuccess = () => {
            fP ? RP.result.close() : (this.db = RP.result, this.db.onversionchange = () => {
              var PP;
              this.dropTails(), null === (PP = this.db) || void 0 === PP || PP.close(), this.db = null, this.opening = null
            }, PP(RP.result))
          }, RP.onerror = () => {
            JP(RP.error)
          }
        })), this.opening
      }
    }
  },
  44017: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      h: () => sP,
      k: () => GP
    });
    var AP = RP(43997);
    const fP = new TextEncoder;

    function sP(PP, JP) {
      return new Blob([fP.encode(`${JSON.stringify(PP)}\n`), JP], {
        type: "text/plain"
      })
    }
    class SP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = PP, this.relay = JP, this.nowMs = RP, this.refused = !1, this.skipUntilMs = 0
      }
      async send(PP, JP, RP, fP, SP) {
        if (this.goesDirect(JP, RP)) return null;
        const GP = sP({
            token: this.token,
            contentType: RP,
            target: PP
          }, JP),
          lP = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: GP,
            signal: fP
          };
        let wP;
        try {
          const PP = JP.byteLength <= AP.d ? await AP.g.fetch(this.relay.url, lP, GP.size, RP) : await fetch(this.relay.url, lP);
          if (!PP.ok) throw new Error(`HTTP ${PP.status}`);
          if (wP = await PP.json(), "refused" !== wP.outcome && ("forwarded" !== wP.outcome || !Number.isInteger(wP.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(wP)}`)
        } catch (IP) {
          if (!0 === (null === SP || void 0 === SP ? void 0 : SP.aborted)) throw IP;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", IP), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === wP.outcome ? (console.info(`Session replay's part joiner refused to relay (${wP.reason}); uploading straight to storage.`), this.refused = !0, null) : wP.status
      }
      beacon(PP, JP, RP, AP) {
        if (this.goesDirect(JP, RP)) return null;
        const fP = sP({
          token: this.token,
          contentType: RP,
          target: PP
        }, JP);
        return AP.sendUploadBeacon(this.relay.url, fP, fP.size)
      }
      goesDirect(PP, JP) {
        return this.refused || this.nowMs() < this.skipUntilMs || PP.byteLength > this.relay.maxBytes || "video/mp4" === JP
      }
    }

    function GP(PP) {
      return void 0 === (null === PP || void 0 === PP ? void 0 : PP.relay) ? null : new SP(PP.token, PP.relay)
    }
    class lP {
      constructor() {
        this.relays = new Map
      }
      for (PP) {
        let JP = this.relays.get(PP.recordingId);
        return void 0 === JP && (JP = GP(PP.partJoiner), this.relays.set(PP.recordingId, JP)), JP
      }
    }
  },
  44028: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => yP,
      g: () => vP,
      k: () => lP
    });
    var AP = RP(43997),
      fP = RP(1471),
      sP = RP(44026);
    const SP = 1024;

    function GP(PP) {
      return 6e4 + Math.ceil(PP / 16384 * 1e3)
    }

    function lP(PP, JP, RP) {
      const fP = new FormData;
      let sP = JP.byteLength + SP;
      for (const [SP, GP] of Object.entries(PP.fields)) fP.append(SP, GP), sP += (0, AP.i)(SP) + (0, AP.i)(GP);
      return fP.append("file", new Blob([JP], {
        type: RP
      })), {
        form: fP,
        byteLength: sP
      }
    }

    function wP(PP, JP, RP) {
      return new sP.d(`Segment ${PP} failed with ${JP}${null===RP?"":` (${RP})`}`, JP, RP)
    }

    function IP(PP) {
      if (PP < 200 || PP > 299) throw wP("POST", PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function gP(PP, JP) {
      if ((PP < 200 || PP > 299) && (!JP || 412 !== PP)) throw wP("PUT", PP, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function jP(PP) {
      var JP, RP;
      if (PP.ok) return null;
      let AP;
      try {
        AP = await PP.text()
      } catch (fP) {
        return console.warn("Session replay couldn't read storage's error answer", fP), null
      }
      return null !== (JP = null === (RP = /<Code>([^<]+)<\/Code>/.exec(AP)) || void 0 === RP ? void 0 : RP[1]) && void 0 !== JP ? JP : null
    }
    class vP {
      constructor(PP) {
        var JP;
        let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = PP, this.deadline = void 0, this.relay = void 0, this.deadline = RP.deadline, this.relay = null !== (JP = RP.relay) && void 0 !== JP ? JP : null
      }
      requestPutUrl(PP) {
        return this.presign(PP)
      }
      requestPostTargets(PP) {
        return this.presign(PP)
      }
      async presign(PP) {
        const JP = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(PP),
          signal: this.signal(6e4)
        });
        if (!JP.ok) throw new sP.d(`Segment presign failed with ${JP.status}`, JP.status);
        return await JP.json()
      }
      async put(PP, JP, RP, fP) {
        const sP = await this.sendThroughRelay({
          method: "PUT",
          url: PP,
          ifNoneMatch: fP
        }, JP, RP);
        if (null !== sP) return void gP(sP, fP);
        const SP = {
            method: "PUT",
            headers: {
              "Content-Type": RP,
              ...fP ? {
                "If-None-Match": "*"
              } : {}
            },
            body: JP,
            signal: this.signal(GP(JP.byteLength))
          },
          lP = JP.byteLength <= AP.d ? await AP.g.fetch(PP, SP, JP.byteLength, RP) : await fetch(PP, SP);
        gP(lP.status, fP, await jP(lP))
      }
      async post(PP, JP, RP) {
        const fP = await this.sendThroughRelay({
          method: "POST",
          url: PP.url,
          fields: PP.fields
        }, JP, RP);
        if (null !== fP) return void IP(fP);
        const {
          form: sP,
          byteLength: SP
        } = lP(PP, JP, RP), wP = {
          method: "POST",
          body: sP,
          signal: this.signal(GP(SP))
        }, gP = SP <= AP.d ? await AP.g.fetch(PP.url, wP, SP, RP) : await fetch(PP.url, wP);
        IP(gP.status, await jP(gP))
      }
      async sendThroughRelay(PP, JP, RP) {
        return null === this.relay ? null : await this.relay.send(PP, JP, RP, this.signal(GP(JP.byteLength)), this.deadline)
      }
      signal(PP) {
        const JP = (0, fP.y)(PP);
        return void 0 === this.deadline ? JP : (0, fP.m)([this.deadline, JP])
      }
    }
    class yP {
      async requestPutUrl(PP) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(PP) {
        return {
          targets: Array.from({
            length: PP.parts.count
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
  43968: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP
    });
    var AP = RP(39393),
      fP = RP.n(AP);

    function sP() {
      return fP()('(()=>{var PP={14:(PP,JP,RP)=>{function AP(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function fP(PP){return PP instanceof Uint8Array&&(!AP()||!Buffer.isBuffer(PP))}function sP(PP){return PP instanceof ArrayBuffer}function SP(PP){return!!AP()&&Buffer.isBuffer(PP)}var GP=RP(19).d,lP=RP(28).c,wP="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";JP.c=function(PP){if(!fP(PP)&&!sP(PP)&&!SP(PP))throw new TypeError(wP);var JP=!1,RP=!1;fP(PP)?JP=!0:sP(PP)&&(RP=!0,PP=new Uint8Array(PP));var AP,GP,IP,gP=new lP(PP),jP=gP.maxCompressedLength();if(JP?(AP=new Uint8Array(jP),IP=gP.compressToBuffer(AP)):RP?(AP=new ArrayBuffer(jP),GP=new Uint8Array(AP),IP=gP.compressToBuffer(GP)):(AP=Buffer.alloc(jP),IP=gP.compressToBuffer(AP)),!AP.slice){var vP=new Uint8Array(Array.prototype.slice.call(AP,0,IP));if(JP)return vP;if(RP)return vP.buffer;throw new Error("Not implemented")}return AP.slice(0,IP)}},28:(PP,JP)=>{var RP=new Array(15);function AP(PP,JP){return 506832829*PP>>>JP}function fP(PP,JP){return PP[JP]+(PP[JP+1]<<8)+(PP[JP+2]<<16)+(PP[JP+3]<<24)}function sP(PP,JP,RP){return PP[JP]===PP[RP]&&PP[JP+1]===PP[RP+1]&&PP[JP+2]===PP[RP+2]&&PP[JP+3]===PP[RP+3]}function SP(PP,JP,RP,AP,fP){return RP<=60?(AP[fP]=RP-1<<2,fP+=1):RP<256?(AP[fP]=240,AP[fP+1]=RP-1,fP+=2):(AP[fP]=244,AP[fP+1]=RP-1&255,AP[fP+2]=RP-1>>>8,fP+=3),function(PP,JP,RP,AP,fP){var sP;for(sP=0;sP<fP;sP++)RP[AP+sP]=PP[JP+sP]}(PP,JP,AP,fP,RP),fP+RP}function GP(PP,JP,RP,AP){return AP<12&&RP<2048?(PP[JP]=1+(AP-4<<2)+(RP>>>8<<5),PP[JP+1]=255&RP,JP+2):(PP[JP]=2+(AP-1<<2),PP[JP+1]=255&RP,PP[JP+2]=RP>>>8,JP+3)}function lP(PP,JP,RP,AP){for(;AP>=68;)JP=GP(PP,JP,RP,64),AP-=64;return AP>64&&(JP=GP(PP,JP,RP,60),AP-=60),GP(PP,JP,RP,AP)}function wP(PP,JP,GP,wP,IP){for(var gP=1;1<<gP<=GP&&gP<=14;)gP+=1;var jP=32-(gP-=1);"undefined"===typeof RP[gP]&&(RP[gP]=new Uint16Array(1<<gP));var vP,yP=RP[gP];for(vP=0;vP<yP.length;vP++)yP[vP]=0;var zP,pP,xP,LP,HP,ZP,nP,DP,TP,hP,aP=JP+GP,YP=JP,iP=JP,WP=!0;if(GP>=15)for(zP=aP-15,xP=AP(fP(PP,JP+=1),jP);WP;){ZP=32,LP=JP;do{if(pP=xP,nP=ZP>>>5,ZP+=1,LP=(JP=LP)+nP,JP>zP){WP=!1;break}xP=AP(fP(PP,LP),jP),HP=YP+yP[pP],yP[pP]=JP-YP}while(!sP(PP,JP,HP));if(!WP)break;IP=SP(PP,iP,JP-iP,wP,IP);do{for(DP=JP,TP=4;JP+TP<aP&&PP[JP+TP]===PP[HP+TP];)TP+=1;if(JP+=TP,IP=lP(wP,IP,DP-HP,TP),iP=JP,JP>=zP){WP=!1;break}yP[AP(fP(PP,JP-1),jP)]=JP-1-YP,HP=YP+yP[hP=AP(fP(PP,JP),jP)],yP[hP]=JP-YP}while(sP(PP,JP,HP));if(!WP)break;xP=AP(fP(PP,JP+=1),jP)}return iP<aP&&(IP=SP(PP,iP,aP-iP,wP,IP)),IP}function IP(PP){this.array=PP}IP.prototype.maxCompressedLength=function(){var PP=this.array.length;return 32+PP+Math.floor(PP/6)},IP.prototype.compressToBuffer=function(PP){var JP,RP=this.array,AP=RP.length,fP=0,sP=0;for(sP=function(PP,JP,RP){do{JP[RP]=127&PP,(PP>>>=7)>0&&(JP[RP]+=128),RP+=1}while(PP>0);return RP}(AP,PP,sP);fP<AP;)sP=wP(RP,fP,JP=Math.min(AP-fP,65536),PP,sP),fP+=JP;return sP},JP.c=IP},19:(PP,JP)=>{var RP=[0,255,65535,16777215,4294967295];function AP(PP,JP,RP,AP,fP){var sP;for(sP=0;sP<fP;sP++)RP[AP+sP]=PP[JP+sP]}function fP(PP,JP,RP,AP){var fP;for(fP=0;fP<AP;fP++)PP[JP+fP]=PP[JP-RP+fP]}function sP(PP){this.array=PP,this.pos=0}sP.prototype.readUncompressedLength=function(){for(var PP,JP,RP=0,AP=0;AP<32&&this.pos<this.array.length;){if(PP=this.array[this.pos],this.pos+=1,(JP=127&PP)<<AP>>>AP!==JP)return-1;if(RP|=JP<<AP,PP<128)return RP;AP+=7}return-1},sP.prototype.uncompressToBuffer=function(PP){for(var JP,sP,SP,GP,lP=this.array,wP=lP.length,IP=this.pos,gP=0;IP<lP.length;)if(JP=lP[IP],IP+=1,0===(3&JP)){if((sP=1+(JP>>>2))>60){if(IP+3>=wP)return!1;SP=sP-60,sP=1+((sP=lP[IP]+(lP[IP+1]<<8)+(lP[IP+2]<<16)+(lP[IP+3]<<24))&RP[SP]),IP+=SP}if(IP+sP>wP)return!1;AP(lP,IP,PP,gP,sP),IP+=sP,gP+=sP}else{switch(3&JP){case 1:sP=4+(JP>>>2&7),GP=lP[IP]+(JP>>>5<<8),IP+=1;break;case 2:if(IP+1>=wP)return!1;sP=1+(JP>>>2),GP=lP[IP]+(lP[IP+1]<<8),IP+=2;break;case 3:if(IP+3>=wP)return!1;sP=1+(JP>>>2),GP=lP[IP]+(lP[IP+1]<<8)+(lP[IP+2]<<16)+(lP[IP+3]<<24),IP+=4}if(0===GP||GP>gP)return!1;fP(PP,gP,GP,sP),gP+=sP}return!0},JP.d=sP}},JP={};var RP=function RP(AP){var fP=JP[AP];if(void 0!==fP)return fP.exports;var sP=JP[AP]={exports:{}};return PP[AP](sP,sP.exports,RP),sP.exports}(14);function AP(PP){const JP=(new TextEncoder).encode(PP);return{bytes:(0,RP.c)(JP),inflatedBytes:JP.byteLength}}const fP=self;self.onmessage=PP=>{const{id:JP,text:RP}=PP.data,sP={id:JP,...AP(RP)};fP.postMessage(sP,[sP.bytes.buffer])}})();', "Worker", void 0, RP.p + "replayDomChunk.worker.50121f31.worker.js")
    }
    class SP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = PP, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(PP) {
        return new Promise(((JP, RP) => {
          var AP;
          const fP = null !== (AP = this.worker) && void 0 !== AP ? AP : this.start();
          if (null === fP) return void RP(this.failure);
          const sP = this.nextId++;
          this.waiting.set(sP, {
            resolve: JP,
            reject: RP
          });
          const SP = {
            id: sP,
            text: PP
          };
          fP.postMessage(SP), this.watchdog ??= this.startWatchdog()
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
          this.worker = new sP
        } catch (PP) {
          return this.broke(`didn't start: ${String(PP)}`), null
        }
        return this.worker.onmessage = PP => {
          const {
            id: JP,
            bytes: RP,
            inflatedBytes: AP
          } = PP.data, fP = this.waiting.get(JP);
          this.waiting.delete(JP), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === fP || void 0 === fP || fP.resolve({
            bytes: RP,
            inflatedBytes: AP
          })
        }, this.worker.onerror = PP => {
          this.broke(PP.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const PP = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - PP > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(PP) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${PP}`), this.fail(new Error(`page recording worker failed: ${PP}`))
      }
      fail(PP) {
        var JP;
        this.failure ??= PP, this.stopWatchdog(), null === (JP = this.worker) || void 0 === JP || JP.terminate(), this.worker = null;
        for (const {
            reject: RP
          }
          of this.waiting.values()) RP(PP);
        this.waiting.clear()
      }
    }
  },
  43944: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP
    });
    var AP = RP(43952);

    function fP(PP) {
      const JP = (new TextEncoder).encode(PP);
      return {
        bytes: (0, AP.c)(JP),
        inflatedBytes: JP.byteLength
      }
    }
  },
  43972: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    const AP = 20;
    let fP = Date.now() - performance.now();

    function sP() {
      const PP = performance.now(),
        JP = Date.now();
      return Math.abs(JP - (PP + fP)) > AP && (fP = JP - PP), PP + fP
    }
  },
  43978: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    var AP = RP(43983),
      fP = RP(43991),
      sP = RP(1453);

    function SP() {
      return {
        segmentUploadUrl: `${sP.clientSideServerUrls.indexUrl}${AP.p}`,
        manifestUrl: `${sP.clientSideServerUrls.indexUrl}${AP.h}`,
        timeline: {
          url: `${sP.clientSideServerUrls.indexUrl}${fP.o}`,
          maxEvents: fP.g,
          maxBodyBytes: fP.c
        }
      }
    }
  },
  43997: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP,
      g: () => SP,
      i: () => sP
    });
    var AP = RP(2044);
    const fP = 32768;

    function sP(PP) {
      return (new TextEncoder).encode(PP).byteLength
    }
    const SP = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(PP, JP, RP, fP, sP) {
        if (this.inFlightBytes + RP > 49152) return await fetch(PP, JP);
        this.inFlightBytes += RP, this.countLabel(fP, 1), null === sP || void 0 === sP || sP(!0);
        const SP = () => {
          this.inFlightBytes -= RP, this.countLabel(fP, -1)
        };
        let GP;
        try {
          GP = await fetch(PP, {
            ...JP,
            keepalive: !0
          })
        } catch (wP) {
          var lP;
          if (SP(), null !== (lP = JP.signal) && void 0 !== lP && lP.aborted || (0, AP.b)()) throw wP;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", wP), null === sP || void 0 === sP || sP(!1), await fetch(PP, JP)
        }
        return SP(), GP
      }
      isInFlight(PP) {
        var JP;
        return (null !== (JP = this.inFlightLabels.get(PP)) && void 0 !== JP ? JP : 0) > 0
      }
      sendBeacon(PP, JP) {
        const RP = sP(JP);
        return !(this.inFlightBytes + RP > 57344) && this.beaconSent(navigator.sendBeacon(PP, new Blob([JP], {
          type: "text/plain"
        })), RP)
      }
      sendUploadBeacon(PP, JP, RP) {
        return !(this.inFlightBytes + RP > 40960) && this.beaconSent(navigator.sendBeacon(PP, JP), RP)
      }
      countLabel(PP, JP) {
        var RP;
        void 0 !== PP && this.inFlightLabels.set(PP, (null !== (RP = this.inFlightLabels.get(PP)) && void 0 !== RP ? RP : 0) + JP)
      }
      beaconSent(PP, JP) {
        return PP && (this.inFlightBytes += JP, setTimeout((() => {
          this.inFlightBytes -= JP
        }), 1e4)), PP
      }
    }
  },
  44006: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    var AP = RP(43997),
      fP = RP(1471);
    const sP = 6e4;
    async function SP(PP, JP) {
      const RP = JSON.stringify(JP);
      try {
        const JP = await AP.g.fetch(PP, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: RP,
          signal: (0, fP.y)(sP)
        }, (0, AP.i)(RP));
        return await async function(PP) {
          if (!PP.ok) return 413 === PP.status ? "refused" : "retryLater";
          const JP = await PP.json();
          return "rejected" in JP ? (console.warn(`Session replay manifest refused: ${JP.reason}`), JP.retryable ? "retryLater" : "refused") : "uploaded"
        }(JP)
      } catch (SP) {
        return console.warn("Session replay manifest upload failed.", SP), "retryLater"
      }
    }
  },
  44013: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      g: () => lP
    });
    var AP = RP(43997);
    const fP = 16384,
      sP = 100,
      SP = (0, AP.i)(',"domSegments":[]');

    function GP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fP;
      const {
        domSegments: GP,
        ...lP
      } = PP.manifest, wP = () => ({
        ...PP,
        manifest: {
          ...lP,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), IP = (0, AP.i)(JSON.stringify(wP())), gP = [];
      let jP = {
          request: wP(),
          items: []
        },
        vP = IP;
      const yP = (PP, JP) => {
          var RP;
          return "domSegments" === JP ? null !== (RP = PP.manifest.domSegments) && void 0 !== RP ? RP : [] : "creatorGrants" === JP ? PP.creatorGrants : PP.manifest[JP]
        },
        zP = (PP, JP, RP) => RP + (PP.length > 0 ? 1 : "domSegments" === JP.list ? SP : 0);
      for (const fP of JP) {
        const PP = (0, AP.i)(JSON.stringify(fP.value));
        let JP = yP(jP.request, fP.list);
        jP.items.length > 0 && (vP + zP(JP, fP, PP) > RP || JP.length >= sP) && (gP.push(jP), jP = {
          request: wP(),
          items: []
        }, vP = IP, JP = yP(jP.request, fP.list)), vP += zP(JP, fP, PP), "domSegments" === fP.list && (jP.request.manifest.domSegments = JP), JP.push(fP.value), jP.items.push(fP)
      }
      return gP.push(jP), gP
    }

    function lP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fP;
      return GP(PP, function(PP) {
        var JP;
        return [...PP.creatorGrants.map((PP => ({
          list: "creatorGrants",
          value: PP
        }))), ...PP.manifest.games.map((PP => ({
          list: "games",
          value: PP
        }))), ...PP.manifest.videoSegments.map((PP => ({
          list: "videoSegments",
          value: PP
        }))), ...PP.manifest.telemetrySegments.map((PP => ({
          list: "telemetrySegments",
          value: PP
        }))), ...(null !== (JP = PP.manifest.domSegments) && void 0 !== JP ? JP : []).map((PP => ({
          list: "domSegments",
          value: PP
        })))]
      }(PP), JP).map((PP => {
        let {
          request: JP
        } = PP;
        return JP
      }))
    }
  },
  44026: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP
    });
    class AP extends Error {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(PP), this.status = JP, this.storageCode = RP
      }
    }
  },
  43991: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP,
      g: () => sP,
      i: () => SP,
      m: () => GP,
      o: () => AP
    });
    const AP = "/index/replay/timeline",
      fP = 102400,
      sP = 100,
      SP = 64,
      GP = 32768
  },
  43983: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP,
      d: () => lP,
      h: () => fP,
      l: () => sP,
      p: () => AP,
      r: () => SP
    });
    const AP = "/index/replay/segment-upload-url",
      fP = "/index/replay/manifest";
    const sP = 65536;

    function SP(PP) {
      return {
        count: Math.ceil(PP.segmentDurationMs / PP.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * PP.bitrate / 8 * (PP.partDurationMs / 1e3)) + 32768
      }
    }
    const GP = 24576,
      lP = (Math.ceil(GP / 3), 432e5)
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);