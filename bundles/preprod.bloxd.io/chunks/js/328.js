export const id = 328;
export const ids = [328];
export const modules = {
  42601: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD
    });
    var kD = FD(7014);
    const sD = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function UD(DD) {
      return new Promise(((JD, FD) => {
        DD.onsuccess = () => {
          JD(DD.result)
        }, DD.onerror = () => {
          FD(DD.error)
        }
      }))
    }

    function xD(DD) {
      return new Promise(((JD, FD) => {
        DD.oncomplete = () => {
          JD()
        }, DD.onerror = () => {
          FD(DD.error)
        }, DD.onabort = () => {
          var JD;
          FD(null !== (JD = DD.error) && void 0 !== JD ? JD : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function dD(DD) {
      return IDBKeyRange.bound([DD], [DD, []])
    }

    function uD(DD, JD) {
      return IDBKeyRange.bound([DD, JD], [DD, JD, []])
    }
    class pD {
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
      putRecording(DD) {
        this.write(["recordings"], (JD => {
          JD.objectStore("recordings").put(DD)
        }))
      }
      putVideoSequence(DD, JD, FD) {
        this.write(["recordings", "videoSequences"], (kD => {
          kD.objectStore("recordings").put(DD), kD.objectStore("videoSequences").put({
            recordingId: DD.recordingId,
            segmentId: JD,
            sequence: FD
          })
        }))
      }
      appendVideo(DD, JD) {
        this.write(["videoHeaders", "videoChunks"], (FD => {
          FD.objectStore("videoHeaders").put(DD);
          const kD = FD.objectStore("videoChunks");
          for (const DD of JD) kD.put(DD)
        }))
      }
      putVideoProgress(DD, JD) {
        this.write(["videoProgress", "videoChunks"], (FD => {
          if (FD.objectStore("videoProgress").put(DD), JD > 0) {
            const {
              recordingId: kD,
              segmentId: sD
            } = DD;
            FD.objectStore("videoChunks").delete(IDBKeyRange.bound([kD, sD, 0], [kD, sD, JD], !1, !0))
          }
        }))
      }
      removeVideoChunks(DD, JD) {
        this.write(["videoChunks"], (FD => {
          FD.objectStore("videoChunks").delete(uD(DD, JD))
        }))
      }
      removeVideo(DD, JD) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (FD => {
          FD.objectStore("videoHeaders").delete([DD, JD]), FD.objectStore("videoChunks").delete(uD(DD, JD)), FD.objectStore("videoSequences").delete([DD, JD]), FD.objectStore("videoProgress").delete([DD, JD])
        }))
      }
      putTelemetry(DD) {
        this.write(["telemetry"], (JD => {
          JD.objectStore("telemetry").put(DD)
        }))
      }
      removeTelemetry(DD, JD) {
        this.write(["telemetry"], (FD => {
          FD.objectStore("telemetry").delete([DD, JD])
        }))
      }
      putDom(DD) {
        this.write(["dom"], (JD => {
          JD.objectStore("dom").put(DD)
        }))
      }
      queueDom(DD, JD, FD) {
        this.write(["recordings", "dom", "domTail"], (kD => {
          kD.objectStore("recordings").put(DD), kD.objectStore("dom").put(JD), kD.objectStore("domTail").delete(uD(JD.recordingId, FD))
        }), (kD => {
          console.warn(`Session replay couldn't journal page recording chunk ${JD.sequence}; a closing tab may lose it.`, kD), this.write(["recordings", "domTail"], (kD => {
            kD.objectStore("recordings").put(DD), kD.objectStore("domTail").delete(uD(JD.recordingId, FD))
          }))
        }))
      }
      putDomTail(DD) {
        this.tailRecordings.add(DD.recordingId), this.write(["domTail"], (JD => {
          JD.objectStore("domTail").put(DD)
        }))
      }
      removeDomTail(DD, JD) {
        this.write(["domTail"], (FD => {
          FD.objectStore("domTail").delete(uD(DD, JD))
        }))
      }
      removeDom(DD, JD) {
        this.write(["dom"], (FD => {
          FD.objectStore("dom").delete([DD, JD])
        }))
      }
      putTimeline(DD) {
        this.write(["timeline"], (JD => {
          JD.objectStore("timeline").put(DD)
        }))
      }
      removeTimeline(DD, JD) {
        0 !== JD.length && this.write(["timeline"], (FD => {
          const kD = FD.objectStore("timeline");
          for (const sD of JD) kD.delete([DD, sD])
        }))
      }
      async listRecordings() {
        const DD = await this.open();
        return await UD(DD.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(DD) {
        const JD = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          FD = dD(DD.recordingId),
          kD = DD => UD(JD.objectStore(DD).getAll(FD)),
          [sD, xD, uD, pD, zD, jD, tD, eD] = await Promise.all([kD("videoHeaders"), kD("videoChunks"), kD("videoSequences"), kD("videoProgress"), kD("telemetry"), kD("dom"), kD("domTail"), kD("timeline")]);
        return {
          recording: DD,
          telemetry: zD,
          dom: jD,
          domTails: tD,
          timeline: eD,
          video: sD.map((DD => {
            var JD, FD, kD;
            return {
              header: DD,
              sequence: null !== (JD = null === (FD = uD.find((JD => JD.segmentId === DD.segmentId))) || void 0 === FD ? void 0 : FD.sequence) && void 0 !== JD ? JD : null,
              progress: null !== (kD = pD.find((JD => JD.segmentId === DD.segmentId))) && void 0 !== kD ? kD : null,
              chunks: xD.filter((JD => JD.segmentId === DD.segmentId))
            }
          }))
        }
      }
      async deleteRecording(DD) {
        const JD = (await this.open()).transaction([...sD], "readwrite");
        JD.objectStore("recordings").delete(DD);
        for (const FD of sD.slice(1)) JD.objectStore(FD).delete(dD(DD));
        await xD(JD)
      }
      async forgetSent(DD, JD) {
        const FD = (await this.open()).transaction([...sD], "readwrite"),
          {
            recordingId: kD
          } = DD;
        FD.objectStore("recordings").put(DD);
        for (const sD of JD.videoSegmentIds) FD.objectStore("videoHeaders").delete([kD, sD]), FD.objectStore("videoChunks").delete(uD(kD, sD)), FD.objectStore("videoSequences").delete([kD, sD]), FD.objectStore("videoProgress").delete([kD, sD]);
        for (const sD of JD.telemetrySequences) FD.objectStore("telemetry").delete([kD, sD]);
        for (const sD of JD.domSequences) FD.objectStore("dom").delete([kD, sD]);
        for (const sD of JD.domTailChunks) FD.objectStore("domTail").delete(uD(kD, sD));
        for (const sD of JD.timelineUuids) FD.objectStore("timeline").delete([kD, sD]);
        await xD(FD)
      }
      write(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DD => {
          this.fail(DD)
        };
        if (this.failed) return;
        const kD = kD => {
          try {
            var sD;
            const UD = kD.transaction(DD, "readwrite");
            JD(UD), null === (sD = UD.commit) || void 0 === sD || sD.call(UD), xD(UD).catch(FD)
          } catch (UD) {
            FD(UD)
          }
        };
        null === this.db ? this.open().then(kD, (DD => {
          this.fail(DD)
        })) : kD(this.db)
      }
      fail(DD) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", DD), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const DD = DD => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", DD)
        };
        try {
          const JD = this.db.transaction(["domTail"], "readwrite");
          for (const DD of this.tailRecordings) JD.objectStore("domTail").delete(dD(DD));
          xD(JD).catch(DD)
        } catch (JD) {
          DD(JD)
        }
      }
      open() {
        return this.opening ??= new Promise(((DD, JD) => {
          const FD = indexedDB.open(kD.l, 5);
          FD.onupgradeneeded = DD => {
            const JD = FD.result;
            DD.oldVersion < 1 && (JD.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), JD.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), JD.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), JD.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), JD.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), DD.oldVersion < 2 && JD.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), DD.oldVersion < 3 && JD.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), DD.oldVersion < 4 && JD.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), JD.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let sD = !1;
          FD.onblocked = () => {
            sD = !0, JD(new Error("An older tab holds the upload journal at an earlier version"))
          }, FD.onsuccess = () => {
            sD ? FD.result.close() : (this.db = FD.result, this.db.onversionchange = () => {
              var DD;
              this.dropTails(), null === (DD = this.db) || void 0 === DD || DD.close(), this.db = null, this.opening = null
            }, DD(FD.result))
          }, FD.onerror = () => {
            JD(FD.error)
          }
        })), this.opening
      }
    }
  },
  42561: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD,
      g: () => UD,
      h: () => dD
    });
    var kD = FD(42542);
    const sD = new TextEncoder;

    function UD(DD, JD) {
      return new Blob([sD.encode(`${JSON.stringify(DD)}\n`), JD], {
        type: "text/plain"
      })
    }
    class xD {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = DD, this.relay = JD, this.nowMs = FD, this.refused = !1, this.skipUntilMs = 0
      }
      async send(DD, JD, FD, sD, xD) {
        if (this.goesDirect(JD, FD)) return null;
        const dD = UD({
            token: this.token,
            contentType: FD,
            target: DD
          }, JD),
          uD = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: dD,
            signal: sD
          };
        let pD;
        try {
          const DD = JD.byteLength <= kD.b ? await kD.d.fetch(this.relay.url, uD, dD.size, FD) : await fetch(this.relay.url, uD);
          if (!DD.ok) throw new Error(`HTTP ${DD.status}`);
          if (pD = await DD.json(), "refused" !== pD.outcome && ("forwarded" !== pD.outcome || !Number.isInteger(pD.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(pD)}`)
        } catch (zD) {
          if (!0 === (null === xD || void 0 === xD ? void 0 : xD.aborted)) throw zD;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", zD), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === pD.outcome ? (console.info(`Session replay's part joiner refused to relay (${pD.reason}); uploading straight to storage.`), this.refused = !0, null) : pD.status
      }
      beacon(DD, JD, FD, kD) {
        if (this.goesDirect(JD, FD)) return null;
        const sD = UD({
          token: this.token,
          contentType: FD,
          target: DD
        }, JD);
        return kD.sendUploadBeacon(this.relay.url, sD, sD.size)
      }
      goesDirect(DD, JD) {
        return this.refused || this.nowMs() < this.skipUntilMs || DD.byteLength > this.relay.maxBytes || "video/mp4" === JD
      }
    }

    function dD(DD) {
      return void 0 === (null === DD || void 0 === DD ? void 0 : DD.relay) ? null : new xD(DD.token, DD.relay)
    }
    class uD {
      constructor() {
        this.relays = new Map
      }
      for (DD) {
        let JD = this.relays.get(DD.recordingId);
        return void 0 === JD && (JD = dD(DD.partJoiner), this.relays.set(DD.recordingId, JD)), JD
      }
    }
  },
  42576: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => yD,
      c: () => eD,
      d: () => uD
    });
    var kD = FD(42542),
      sD = FD(1473),
      UD = FD(42568);
    const xD = 1024;

    function dD(DD) {
      return 6e4 + Math.ceil(DD / 16384 * 1e3)
    }

    function uD(DD, JD, FD) {
      const sD = new FormData;
      let UD = JD.byteLength + xD;
      for (const [xD, dD] of Object.entries(DD.fields)) sD.append(xD, dD), UD += (0, kD.f)(xD) + (0, kD.f)(dD);
      return sD.append("file", new Blob([JD], {
        type: FD
      })), {
        form: sD,
        byteLength: UD
      }
    }

    function pD(DD, JD, FD) {
      return new UD.b(`Segment ${DD} failed with ${JD}${null===FD?"":` (${FD})`}`, JD, FD)
    }

    function zD(DD) {
      if (DD < 200 || DD > 299) throw pD("POST", DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function jD(DD, JD) {
      if ((DD < 200 || DD > 299) && (!JD || 412 !== DD)) throw pD("PUT", DD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function tD(DD) {
      var JD, FD;
      if (DD.ok) return null;
      let kD;
      try {
        kD = await DD.text()
      } catch (sD) {
        return console.warn("Session replay couldn't read storage's error answer", sD), null
      }
      return null !== (JD = null === (FD = /<Code>([^<]+)<\/Code>/.exec(kD)) || void 0 === FD ? void 0 : FD[1]) && void 0 !== JD ? JD : null
    }
    class eD {
      constructor(DD) {
        var JD;
        let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = DD, this.deadline = void 0, this.relay = void 0, this.deadline = FD.deadline, this.relay = null !== (JD = FD.relay) && void 0 !== JD ? JD : null
      }
      requestPutUrl(DD) {
        return this.presign(DD)
      }
      requestPostTargets(DD) {
        return this.presign(DD)
      }
      async presign(DD) {
        const JD = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(DD),
          signal: this.signal(6e4)
        });
        if (!JD.ok) throw new UD.b(`Segment presign failed with ${JD.status}`, JD.status);
        return await JD.json()
      }
      async put(DD, JD, FD, sD) {
        const UD = await this.sendThroughRelay({
          method: "PUT",
          url: DD,
          ifNoneMatch: sD
        }, JD, FD);
        if (null !== UD) return void jD(UD, sD);
        const xD = {
            method: "PUT",
            headers: {
              "Content-Type": FD,
              ...sD ? {
                "If-None-Match": "*"
              } : {}
            },
            body: JD,
            signal: this.signal(dD(JD.byteLength))
          },
          uD = JD.byteLength <= kD.b ? await kD.d.fetch(DD, xD, JD.byteLength, FD) : await fetch(DD, xD);
        jD(uD.status, sD, await tD(uD))
      }
      async post(DD, JD, FD) {
        const sD = await this.sendThroughRelay({
          method: "POST",
          url: DD.url,
          fields: DD.fields
        }, JD, FD);
        if (null !== sD) return void zD(sD);
        const {
          form: UD,
          byteLength: xD
        } = uD(DD, JD, FD), pD = {
          method: "POST",
          body: UD,
          signal: this.signal(dD(xD))
        }, jD = xD <= kD.b ? await kD.d.fetch(DD.url, pD, xD, FD) : await fetch(DD.url, pD);
        zD(jD.status, await tD(jD))
      }
      async sendThroughRelay(DD, JD, FD) {
        return null === this.relay ? null : await this.relay.send(DD, JD, FD, this.signal(dD(JD.byteLength)), this.deadline)
      }
      signal(DD) {
        const JD = (0, sD.t)(DD);
        return void 0 === this.deadline ? JD : (0, sD.k)([this.deadline, JD])
      }
    }
    class yD {
      async requestPutUrl(DD) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(DD) {
        return {
          targets: Array.from({
            length: DD.parts.count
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
  42511: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD
    });
    var kD = FD(41146),
      sD = FD.n(kD);

    function UD() {
      return sD()('(()=>{var DD={13:(DD,JD,FD)=>{function kD(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function sD(DD){return DD instanceof Uint8Array&&(!kD()||!Buffer.isBuffer(DD))}function UD(DD){return DD instanceof ArrayBuffer}function xD(DD){return!!kD()&&Buffer.isBuffer(DD)}var dD=FD(18).e,uD=FD(24).e,pD="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";JD.b=function(DD){if(!sD(DD)&&!UD(DD)&&!xD(DD))throw new TypeError(pD);var JD=!1,FD=!1;sD(DD)?JD=!0:UD(DD)&&(FD=!0,DD=new Uint8Array(DD));var kD,dD,zD,jD=new uD(DD),tD=jD.maxCompressedLength();if(JD?(kD=new Uint8Array(tD),zD=jD.compressToBuffer(kD)):FD?(kD=new ArrayBuffer(tD),dD=new Uint8Array(kD),zD=jD.compressToBuffer(dD)):(kD=Buffer.alloc(tD),zD=jD.compressToBuffer(kD)),!kD.slice){var eD=new Uint8Array(Array.prototype.slice.call(kD,0,zD));if(JD)return eD;if(FD)return eD.buffer;throw new Error("Not implemented")}return kD.slice(0,zD)}},24:(DD,JD)=>{var FD=new Array(15);function kD(DD,JD){return 506832829*DD>>>JD}function sD(DD,JD){return DD[JD]+(DD[JD+1]<<8)+(DD[JD+2]<<16)+(DD[JD+3]<<24)}function UD(DD,JD,FD){return DD[JD]===DD[FD]&&DD[JD+1]===DD[FD+1]&&DD[JD+2]===DD[FD+2]&&DD[JD+3]===DD[FD+3]}function xD(DD,JD,FD,kD,sD){return FD<=60?(kD[sD]=FD-1<<2,sD+=1):FD<256?(kD[sD]=240,kD[sD+1]=FD-1,sD+=2):(kD[sD]=244,kD[sD+1]=FD-1&255,kD[sD+2]=FD-1>>>8,sD+=3),function(DD,JD,FD,kD,sD){var UD;for(UD=0;UD<sD;UD++)FD[kD+UD]=DD[JD+UD]}(DD,JD,kD,sD,FD),sD+FD}function dD(DD,JD,FD,kD){return kD<12&&FD<2048?(DD[JD]=1+(kD-4<<2)+(FD>>>8<<5),DD[JD+1]=255&FD,JD+2):(DD[JD]=2+(kD-1<<2),DD[JD+1]=255&FD,DD[JD+2]=FD>>>8,JD+3)}function uD(DD,JD,FD,kD){for(;kD>=68;)JD=dD(DD,JD,FD,64),kD-=64;return kD>64&&(JD=dD(DD,JD,FD,60),kD-=60),dD(DD,JD,FD,kD)}function pD(DD,JD,dD,pD,zD){for(var jD=1;1<<jD<=dD&&jD<=14;)jD+=1;var tD=32-(jD-=1);"undefined"===typeof FD[jD]&&(FD[jD]=new Uint16Array(1<<jD));var eD,yD=FD[jD];for(eD=0;eD<yD.length;eD++)yD[eD]=0;var hD,rD,GD,BD,LD,SD,fD,nD,qD,ID,cD=JD+dD,CD=JD,ZD=JD,VD=!0;if(dD>=15)for(hD=cD-15,GD=kD(sD(DD,JD+=1),tD);VD;){SD=32,BD=JD;do{if(rD=GD,fD=SD>>>5,SD+=1,BD=(JD=BD)+fD,JD>hD){VD=!1;break}GD=kD(sD(DD,BD),tD),LD=CD+yD[rD],yD[rD]=JD-CD}while(!UD(DD,JD,LD));if(!VD)break;zD=xD(DD,ZD,JD-ZD,pD,zD);do{for(nD=JD,qD=4;JD+qD<cD&&DD[JD+qD]===DD[LD+qD];)qD+=1;if(JD+=qD,zD=uD(pD,zD,nD-LD,qD),ZD=JD,JD>=hD){VD=!1;break}yD[kD(sD(DD,JD-1),tD)]=JD-1-CD,LD=CD+yD[ID=kD(sD(DD,JD),tD)],yD[ID]=JD-CD}while(UD(DD,JD,LD));if(!VD)break;GD=kD(sD(DD,JD+=1),tD)}return ZD<cD&&(zD=xD(DD,ZD,cD-ZD,pD,zD)),zD}function zD(DD){this.array=DD}zD.prototype.maxCompressedLength=function(){var DD=this.array.length;return 32+DD+Math.floor(DD/6)},zD.prototype.compressToBuffer=function(DD){var JD,FD=this.array,kD=FD.length,sD=0,UD=0;for(UD=function(DD,JD,FD){do{JD[FD]=127&DD,(DD>>>=7)>0&&(JD[FD]+=128),FD+=1}while(DD>0);return FD}(kD,DD,UD);sD<kD;)UD=pD(FD,sD,JD=Math.min(kD-sD,65536),DD,UD),sD+=JD;return UD},JD.e=zD},18:(DD,JD)=>{var FD=[0,255,65535,16777215,4294967295];function kD(DD,JD,FD,kD,sD){var UD;for(UD=0;UD<sD;UD++)FD[kD+UD]=DD[JD+UD]}function sD(DD,JD,FD,kD){var sD;for(sD=0;sD<kD;sD++)DD[JD+sD]=DD[JD-FD+sD]}function UD(DD){this.array=DD,this.pos=0}UD.prototype.readUncompressedLength=function(){for(var DD,JD,FD=0,kD=0;kD<32&&this.pos<this.array.length;){if(DD=this.array[this.pos],this.pos+=1,(JD=127&DD)<<kD>>>kD!==JD)return-1;if(FD|=JD<<kD,DD<128)return FD;kD+=7}return-1},UD.prototype.uncompressToBuffer=function(DD){for(var JD,UD,xD,dD,uD=this.array,pD=uD.length,zD=this.pos,jD=0;zD<uD.length;)if(JD=uD[zD],zD+=1,0===(3&JD)){if((UD=1+(JD>>>2))>60){if(zD+3>=pD)return!1;xD=UD-60,UD=1+((UD=uD[zD]+(uD[zD+1]<<8)+(uD[zD+2]<<16)+(uD[zD+3]<<24))&FD[xD]),zD+=xD}if(zD+UD>pD)return!1;kD(uD,zD,DD,jD,UD),zD+=UD,jD+=UD}else{switch(3&JD){case 1:UD=4+(JD>>>2&7),dD=uD[zD]+(JD>>>5<<8),zD+=1;break;case 2:if(zD+1>=pD)return!1;UD=1+(JD>>>2),dD=uD[zD]+(uD[zD+1]<<8),zD+=2;break;case 3:if(zD+3>=pD)return!1;UD=1+(JD>>>2),dD=uD[zD]+(uD[zD+1]<<8)+(uD[zD+2]<<16)+(uD[zD+3]<<24),zD+=4}if(0===dD||dD>jD)return!1;sD(DD,jD,dD,UD),jD+=UD}return!0},JD.e=UD}},JD={};var FD=function FD(kD){var sD=JD[kD];if(void 0!==sD)return sD.exports;var UD=JD[kD]={exports:{}};return DD[kD](UD,UD.exports,FD),UD.exports}(13);function kD(DD){const JD=(new TextEncoder).encode(DD);return{bytes:(0,FD.b)(JD),inflatedBytes:JD.byteLength}}const sD=self;self.onmessage=DD=>{const{id:JD,text:FD}=DD.data,UD={id:JD,...kD(FD)};sD.postMessage(UD,[UD.bytes.buffer])}})();', "Worker", void 0, FD.p + "replayDomChunk.worker.d759ac69.worker.js")
    }
    class xD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = DD, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(DD) {
        return new Promise(((JD, FD) => {
          var kD;
          const sD = null !== (kD = this.worker) && void 0 !== kD ? kD : this.start();
          if (null === sD) return void FD(this.failure);
          const UD = this.nextId++;
          this.waiting.set(UD, {
            resolve: JD,
            reject: FD
          });
          const xD = {
            id: UD,
            text: DD
          };
          sD.postMessage(xD), this.watchdog ??= this.startWatchdog()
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
          this.worker = new UD
        } catch (DD) {
          return this.broke(`didn't start: ${String(DD)}`), null
        }
        return this.worker.onmessage = DD => {
          const {
            id: JD,
            bytes: FD,
            inflatedBytes: kD
          } = DD.data, sD = this.waiting.get(JD);
          this.waiting.delete(JD), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === sD || void 0 === sD || sD.resolve({
            bytes: FD,
            inflatedBytes: kD
          })
        }, this.worker.onerror = DD => {
          this.broke(DD.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const DD = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - DD > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(DD) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${DD}`), this.fail(new Error(`page recording worker failed: ${DD}`))
      }
      fail(DD) {
        var JD;
        this.failure ??= DD, this.stopWatchdog(), null === (JD = this.worker) || void 0 === JD || JD.terminate(), this.worker = null;
        for (const {
            reject: FD
          }
          of this.waiting.values()) FD(DD);
        this.waiting.clear()
      }
    }
  },
  42486: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD
    });
    var kD = FD(42493);

    function sD(DD) {
      const JD = (new TextEncoder).encode(DD);
      return {
        bytes: (0, kD.c)(JD),
        inflatedBytes: JD.byteLength
      }
    }
  },
  42517: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD
    });
    const kD = 20;
    let sD = Date.now() - performance.now();

    function UD() {
      const DD = performance.now(),
        JD = Date.now();
      return Math.abs(JD - (DD + sD)) > kD && (sD = JD - DD), DD + sD
    }
  },
  42521: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD
    });
    var kD = FD(42525),
      sD = FD(42534),
      UD = FD(1455);

    function xD() {
      return {
        segmentUploadUrl: `${UD.clientSideServerUrls.indexUrl}${kD.n}`,
        manifestUrl: `${UD.clientSideServerUrls.indexUrl}${kD.i}`,
        timeline: {
          url: `${UD.clientSideServerUrls.indexUrl}${sD.l}`,
          maxEvents: sD.f,
          maxBodyBytes: sD.c
        }
      }
    }
  },
  42542: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD,
      d: () => xD,
      f: () => UD
    });
    var kD = FD(2167);
    const sD = 32768;

    function UD(DD) {
      return (new TextEncoder).encode(DD).byteLength
    }
    const xD = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(DD, JD, FD, sD, UD) {
        if (this.inFlightBytes + FD > 49152) return await fetch(DD, JD);
        this.inFlightBytes += FD, this.countLabel(sD, 1), null === UD || void 0 === UD || UD(!0);
        const xD = () => {
          this.inFlightBytes -= FD, this.countLabel(sD, -1)
        };
        let dD;
        try {
          dD = await fetch(DD, {
            ...JD,
            keepalive: !0
          })
        } catch (pD) {
          var uD;
          if (xD(), null !== (uD = JD.signal) && void 0 !== uD && uD.aborted || (0, kD.e)()) throw pD;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", pD), null === UD || void 0 === UD || UD(!1), await fetch(DD, JD)
        }
        return xD(), dD
      }
      isInFlight(DD) {
        var JD;
        return (null !== (JD = this.inFlightLabels.get(DD)) && void 0 !== JD ? JD : 0) > 0
      }
      sendBeacon(DD, JD) {
        const FD = UD(JD);
        return !(this.inFlightBytes + FD > 57344) && this.beaconSent(navigator.sendBeacon(DD, new Blob([JD], {
          type: "text/plain"
        })), FD)
      }
      sendUploadBeacon(DD, JD, FD) {
        return !(this.inFlightBytes + FD > 40960) && this.beaconSent(navigator.sendBeacon(DD, JD), FD)
      }
      countLabel(DD, JD) {
        var FD;
        void 0 !== DD && this.inFlightLabels.set(DD, (null !== (FD = this.inFlightLabels.get(DD)) && void 0 !== FD ? FD : 0) + JD)
      }
      beaconSent(DD, JD) {
        return DD && (this.inFlightBytes += JD, setTimeout((() => {
          this.inFlightBytes -= JD
        }), 1e4)), DD
      }
    }
  },
  42544: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(42542),
      sD = FD(1473);
    const UD = 6e4;
    async function xD(DD, JD) {
      const FD = JSON.stringify(JD);
      try {
        const JD = await kD.d.fetch(DD, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: FD,
          signal: (0, sD.t)(UD)
        }, (0, kD.f)(FD));
        return await async function(DD) {
          if (!DD.ok) return 413 === DD.status ? "refused" : "retryLater";
          const JD = await DD.json();
          return "rejected" in JD ? (console.warn(`Session replay manifest refused: ${JD.reason}`), JD.retryable ? "retryLater" : "refused") : "uploaded"
        }(JD)
      } catch (xD) {
        return console.warn("Session replay manifest upload failed.", xD), "retryLater"
      }
    }
  },
  42553: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD,
      f: () => uD
    });
    var kD = FD(42542);
    const sD = 16384,
      UD = 100,
      xD = (0, kD.f)(',"domSegments":[]');

    function dD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sD;
      const {
        domSegments: dD,
        ...uD
      } = DD.manifest, pD = () => ({
        ...DD,
        manifest: {
          ...uD,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), zD = (0, kD.f)(JSON.stringify(pD())), jD = [];
      let tD = {
          request: pD(),
          items: []
        },
        eD = zD;
      const yD = (DD, JD) => {
          var FD;
          return "domSegments" === JD ? null !== (FD = DD.manifest.domSegments) && void 0 !== FD ? FD : [] : "creatorGrants" === JD ? DD.creatorGrants : DD.manifest[JD]
        },
        hD = (DD, JD, FD) => FD + (DD.length > 0 ? 1 : "domSegments" === JD.list ? xD : 0);
      for (const sD of JD) {
        const DD = (0, kD.f)(JSON.stringify(sD.value));
        let JD = yD(tD.request, sD.list);
        tD.items.length > 0 && (eD + hD(JD, sD, DD) > FD || JD.length >= UD) && (jD.push(tD), tD = {
          request: pD(),
          items: []
        }, eD = zD, JD = yD(tD.request, sD.list)), eD += hD(JD, sD, DD), "domSegments" === sD.list && (tD.request.manifest.domSegments = JD), JD.push(sD.value), tD.items.push(sD)
      }
      return jD.push(tD), jD
    }

    function uD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD;
      return dD(DD, function(DD) {
        var JD;
        return [...DD.creatorGrants.map((DD => ({
          list: "creatorGrants",
          value: DD
        }))), ...DD.manifest.games.map((DD => ({
          list: "games",
          value: DD
        }))), ...DD.manifest.videoSegments.map((DD => ({
          list: "videoSegments",
          value: DD
        }))), ...DD.manifest.telemetrySegments.map((DD => ({
          list: "telemetrySegments",
          value: DD
        }))), ...(null !== (JD = DD.manifest.domSegments) && void 0 !== JD ? JD : []).map((DD => ({
          list: "domSegments",
          value: DD
        })))]
      }(DD), JD).map((DD => {
        let {
          request: JD
        } = DD;
        return JD
      }))
    }
  },
  42568: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD
    });
    class kD extends Error {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(DD), this.status = JD, this.storageCode = FD
      }
    }
  },
  42534: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      f: () => UD,
      i: () => xD,
      j: () => dD,
      l: () => kD
    });
    const kD = "/index/replay/timeline",
      sD = 102400,
      UD = 100,
      xD = 64,
      dD = 32768
  },
  42525: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      f: () => uD,
      i: () => sD,
      j: () => UD,
      n: () => kD,
      o: () => xD
    });
    const kD = "/index/replay/segment-upload-url",
      sD = "/index/replay/manifest";
    const UD = 65536;

    function xD(DD) {
      return {
        count: Math.ceil(DD.segmentDurationMs / DD.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * DD.bitrate / 8 * (DD.partDurationMs / 1e3)) + 32768
      }
    }
    const dD = 24576,
      uD = (Math.ceil(dD / 3), 432e5)
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);