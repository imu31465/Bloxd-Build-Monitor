export const id = 309;
export const ids = [309];
export const modules = {
  43316: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => dU
    });
    var tU = FU(6238);
    const aU = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];

    function gU(UU) {
      return new Promise(((uU, FU) => {
        UU.onsuccess = () => {
          uU(UU.result)
        }, UU.onerror = () => {
          FU(UU.error)
        }
      }))
    }

    function pU(UU) {
      return new Promise(((uU, FU) => {
        UU.oncomplete = () => {
          uU()
        }, UU.onerror = () => {
          FU(UU.error)
        }, UU.onabort = () => {
          var uU;
          FU(null !== (uU = UU.error) && void 0 !== uU ? uU : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function nU(UU) {
      return IDBKeyRange.bound([UU], [UU, []])
    }

    function NU(UU, uU) {
      return IDBKeyRange.bound([UU, uU], [UU, uU, []])
    }
    class dU {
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
      putRecording(UU) {
        this.write(["recordings"], (uU => {
          uU.objectStore("recordings").put(UU)
        }))
      }
      putVideoSequence(UU, uU, FU) {
        this.write(["recordings", "videoSequences"], (tU => {
          tU.objectStore("recordings").put(UU), tU.objectStore("videoSequences").put({
            recordingId: UU.recordingId,
            segmentId: uU,
            sequence: FU
          })
        }))
      }
      appendVideo(UU, uU) {
        this.write(["videoHeaders", "videoChunks"], (FU => {
          FU.objectStore("videoHeaders").put(UU);
          const tU = FU.objectStore("videoChunks");
          for (const UU of uU) tU.put(UU)
        }))
      }
      putVideoProgress(UU, uU) {
        this.write(["videoProgress", "videoChunks"], (FU => {
          if (FU.objectStore("videoProgress").put(UU), uU > 0) {
            const {
              recordingId: tU,
              segmentId: aU
            } = UU;
            FU.objectStore("videoChunks").delete(IDBKeyRange.bound([tU, aU, 0], [tU, aU, uU], !1, !0))
          }
        }))
      }
      removeVideoChunks(UU, uU) {
        this.write(["videoChunks"], (FU => {
          FU.objectStore("videoChunks").delete(NU(UU, uU))
        }))
      }
      removeVideo(UU, uU) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (FU => {
          FU.objectStore("videoHeaders").delete([UU, uU]), FU.objectStore("videoChunks").delete(NU(UU, uU)), FU.objectStore("videoSequences").delete([UU, uU]), FU.objectStore("videoProgress").delete([UU, uU])
        }))
      }
      putTelemetry(UU) {
        this.write(["telemetry"], (uU => {
          uU.objectStore("telemetry").put(UU)
        }))
      }
      removeTelemetry(UU, uU) {
        this.write(["telemetry"], (FU => {
          FU.objectStore("telemetry").delete([UU, uU])
        }))
      }
      putDom(UU) {
        this.write(["dom"], (uU => {
          uU.objectStore("dom").put(UU)
        }))
      }
      queueDom(UU, uU, FU) {
        this.write(["recordings", "dom", "domTail"], (tU => {
          tU.objectStore("recordings").put(UU), tU.objectStore("dom").put(uU), tU.objectStore("domTail").delete(NU(uU.recordingId, FU))
        }), (tU => {
          console.warn(`Session replay couldn't journal page recording chunk ${uU.sequence}; a closing tab may lose it.`, tU), this.write(["recordings", "domTail"], (tU => {
            tU.objectStore("recordings").put(UU), tU.objectStore("domTail").delete(NU(uU.recordingId, FU))
          }))
        }))
      }
      putDomTail(UU) {
        this.tailRecordings.add(UU.recordingId), this.write(["domTail"], (uU => {
          uU.objectStore("domTail").put(UU)
        }))
      }
      removeDomTail(UU, uU) {
        this.write(["domTail"], (FU => {
          FU.objectStore("domTail").delete(NU(UU, uU))
        }))
      }
      removeDom(UU, uU) {
        this.write(["dom"], (FU => {
          FU.objectStore("dom").delete([UU, uU])
        }))
      }
      async listRecordings() {
        const UU = await this.open();
        return await gU(UU.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(UU) {
        const uU = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
          FU = nU(UU.recordingId),
          tU = UU => gU(uU.objectStore(UU).getAll(FU)),
          [aU, pU, NU, dU, AU, oU, WU] = await Promise.all([tU("videoHeaders"), tU("videoChunks"), tU("videoSequences"), tU("videoProgress"), tU("telemetry"), tU("dom"), tU("domTail")]);
        return {
          recording: UU,
          telemetry: AU,
          dom: oU,
          domTails: WU,
          video: aU.map((UU => {
            var uU, FU, tU;
            return {
              header: UU,
              sequence: null !== (uU = null === (FU = NU.find((uU => uU.segmentId === UU.segmentId))) || void 0 === FU ? void 0 : FU.sequence) && void 0 !== uU ? uU : null,
              progress: null !== (tU = dU.find((uU => uU.segmentId === UU.segmentId))) && void 0 !== tU ? tU : null,
              chunks: pU.filter((uU => uU.segmentId === UU.segmentId))
            }
          }))
        }
      }
      async deleteRecording(UU) {
        const uU = (await this.open()).transaction([...aU], "readwrite");
        uU.objectStore("recordings").delete(UU);
        for (const FU of aU.slice(1)) uU.objectStore(FU).delete(nU(UU));
        await pU(uU)
      }
      async forgetSent(UU, uU) {
        const FU = (await this.open()).transaction([...aU], "readwrite"),
          {
            recordingId: tU
          } = UU;
        FU.objectStore("recordings").put(UU);
        for (const aU of uU.videoSegmentIds) FU.objectStore("videoHeaders").delete([tU, aU]), FU.objectStore("videoChunks").delete(NU(tU, aU)), FU.objectStore("videoSequences").delete([tU, aU]), FU.objectStore("videoProgress").delete([tU, aU]);
        for (const aU of uU.telemetrySequences) FU.objectStore("telemetry").delete([tU, aU]);
        for (const aU of uU.domSequences) FU.objectStore("dom").delete([tU, aU]);
        for (const aU of uU.domTailChunks) FU.objectStore("domTail").delete(NU(tU, aU));
        await pU(FU)
      }
      write(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU => {
          this.fail(UU)
        };
        if (this.failed) return;
        const tU = tU => {
          try {
            var aU;
            const gU = tU.transaction(UU, "readwrite");
            uU(gU), null === (aU = gU.commit) || void 0 === aU || aU.call(gU), pU(gU).catch(FU)
          } catch (gU) {
            FU(gU)
          }
        };
        null === this.db ? this.open().then(tU, (UU => {
          this.fail(UU)
        })) : tU(this.db)
      }
      fail(UU) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", UU), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const UU = UU => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", UU)
        };
        try {
          const uU = this.db.transaction(["domTail"], "readwrite");
          for (const UU of this.tailRecordings) uU.objectStore("domTail").delete(nU(UU));
          pU(uU).catch(UU)
        } catch (uU) {
          UU(uU)
        }
      }
      open() {
        return this.opening ??= new Promise(((UU, uU) => {
          const FU = indexedDB.open(tU.k, 4);
          FU.onupgradeneeded = UU => {
            const uU = FU.result;
            UU.oldVersion < 1 && (uU.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), uU.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), uU.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), uU.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), uU.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), UU.oldVersion < 2 && uU.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), UU.oldVersion < 3 && uU.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), uU.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            })
          };
          let aU = !1;
          FU.onblocked = () => {
            aU = !0, uU(new Error("An older tab holds the upload journal at an earlier version"))
          }, FU.onsuccess = () => {
            aU ? FU.result.close() : (this.db = FU.result, this.db.onversionchange = () => {
              var UU;
              this.dropTails(), null === (UU = this.db) || void 0 === UU || UU.close(), this.db = null, this.opening = null
            }, UU(FU.result))
          }, FU.onerror = () => {
            uU(FU.error)
          }
        })), this.opening
      }
    }
  },
  43297: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      e: () => gU,
      i: () => nU
    });
    var tU = FU(43277);
    const aU = new TextEncoder;

    function gU(UU, uU) {
      return new Blob([aU.encode(`${JSON.stringify(UU)}\n`), uU], {
        type: "text/plain"
      })
    }
    class pU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = UU, this.relay = uU, this.nowMs = FU, this.refused = !1, this.skipUntilMs = 0
      }
      async send(UU, uU, FU, aU, pU) {
        if (this.goesDirect(uU, FU)) return null;
        const nU = gU({
            token: this.token,
            contentType: FU,
            target: UU
          }, uU),
          NU = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: nU,
            signal: aU
          };
        let dU;
        try {
          const UU = uU.byteLength <= tU.b ? await tU.d.fetch(this.relay.url, NU, nU.size, FU) : await fetch(this.relay.url, NU);
          if (!UU.ok) throw new Error(`HTTP ${UU.status}`);
          if (dU = await UU.json(), "refused" !== dU.outcome && ("forwarded" !== dU.outcome || !Number.isInteger(dU.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(dU)}`)
        } catch (AU) {
          if (!0 === (null === pU || void 0 === pU ? void 0 : pU.aborted)) throw AU;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", AU), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === dU.outcome ? (console.info(`Session replay's part joiner refused to relay (${dU.reason}); uploading straight to storage.`), this.refused = !0, null) : dU.status
      }
      beacon(UU, uU, FU, tU) {
        if (this.goesDirect(uU, FU)) return null;
        const aU = gU({
          token: this.token,
          contentType: FU,
          target: UU
        }, uU);
        return tU.sendUploadBeacon(this.relay.url, aU, aU.size)
      }
      goesDirect(UU, uU) {
        return this.refused || this.nowMs() < this.skipUntilMs || UU.byteLength > this.relay.maxBytes || "video/mp4" === uU
      }
    }

    function nU(UU) {
      return void 0 === (null === UU || void 0 === UU ? void 0 : UU.relay) ? null : new pU(UU.token, UU.relay)
    }
    class NU {
      constructor() {
        this.relays = new Map
      }
      for (UU) {
        let uU = this.relays.get(UU.recordingId);
        return void 0 === uU && (uU = nU(UU.partJoiner), this.relays.set(UU.recordingId, uU)), uU
      }
    }
  },
  43303: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => xU,
      i: () => KU,
      j: () => NU
    });
    var tU = FU(43277),
      aU = FU(1448),
      gU = FU(43301);
    const pU = 1024;

    function nU(UU) {
      return 6e4 + Math.ceil(UU / 16384 * 1e3)
    }

    function NU(UU, uU, FU) {
      const aU = new FormData;
      let gU = uU.byteLength + pU;
      for (const [pU, nU] of Object.entries(UU.fields)) aU.append(pU, nU), gU += (0, tU.f)(pU) + (0, tU.f)(nU);
      return aU.append("file", new Blob([uU], {
        type: FU
      })), {
        form: aU,
        byteLength: gU
      }
    }

    function dU(UU, uU, FU) {
      return new gU.c(`Segment ${UU} failed with ${uU}${null===FU?"":` (${FU})`}`, uU, FU)
    }

    function AU(UU) {
      if (UU < 200 || UU > 299) throw dU("POST", UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function oU(UU, uU) {
      if ((UU < 200 || UU > 299) && (!uU || 412 !== UU)) throw dU("PUT", UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function WU(UU) {
      var uU, FU;
      if (UU.ok) return null;
      let tU;
      try {
        tU = await UU.text()
      } catch (aU) {
        return console.warn("Session replay couldn't read storage's error answer", aU), null
      }
      return null !== (uU = null === (FU = /<Code>([^<]+)<\/Code>/.exec(tU)) || void 0 === FU ? void 0 : FU[1]) && void 0 !== uU ? uU : null
    }
    class KU {
      constructor(UU) {
        var uU;
        let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = UU, this.deadline = void 0, this.relay = void 0, this.deadline = FU.deadline, this.relay = null !== (uU = FU.relay) && void 0 !== uU ? uU : null
      }
      requestPutUrl(UU) {
        return this.presign(UU)
      }
      requestPostTargets(UU) {
        return this.presign(UU)
      }
      async presign(UU) {
        const uU = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(UU),
          signal: this.signal(6e4)
        });
        if (!uU.ok) throw new gU.c(`Segment presign failed with ${uU.status}`, uU.status);
        return await uU.json()
      }
      async put(UU, uU, FU, aU) {
        const gU = await this.sendThroughRelay({
          method: "PUT",
          url: UU,
          ifNoneMatch: aU
        }, uU, FU);
        if (null !== gU) return void oU(gU, aU);
        const pU = {
            method: "PUT",
            headers: {
              "Content-Type": FU,
              ...aU ? {
                "If-None-Match": "*"
              } : {}
            },
            body: uU,
            signal: this.signal(nU(uU.byteLength))
          },
          NU = uU.byteLength <= tU.b ? await tU.d.fetch(UU, pU, uU.byteLength, FU) : await fetch(UU, pU);
        oU(NU.status, aU, await WU(NU))
      }
      async post(UU, uU, FU) {
        const aU = await this.sendThroughRelay({
          method: "POST",
          url: UU.url,
          fields: UU.fields
        }, uU, FU);
        if (null !== aU) return void AU(aU);
        const {
          form: gU,
          byteLength: pU
        } = NU(UU, uU, FU), dU = {
          method: "POST",
          body: gU,
          signal: this.signal(nU(pU))
        }, oU = pU <= tU.b ? await tU.d.fetch(UU.url, dU, pU, FU) : await fetch(UU.url, dU);
        AU(oU.status, await WU(oU))
      }
      async sendThroughRelay(UU, uU, FU) {
        return null === this.relay ? null : await this.relay.send(UU, uU, FU, this.signal(nU(uU.byteLength)), this.deadline)
      }
      signal(UU) {
        const uU = (0, aU.t)(UU);
        return void 0 === this.deadline ? uU : (0, aU.n)([this.deadline, uU])
      }
    }
    class xU {
      async requestPutUrl(UU) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(UU) {
        return {
          targets: Array.from({
            length: UU.parts.count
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
  43254: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU
    });
    var tU = FU(39003),
      aU = FU.n(tU);

    function gU() {
      return aU()('(()=>{var UU={7:(UU,uU,FU)=>{function tU(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function aU(UU){return UU instanceof Uint8Array&&(!tU()||!Buffer.isBuffer(UU))}function gU(UU){return UU instanceof ArrayBuffer}function pU(UU){return!!tU()&&Buffer.isBuffer(UU)}var nU=FU(10).b,NU=FU(15).d,dU="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";uU.e=function(UU){if(!aU(UU)&&!gU(UU)&&!pU(UU))throw new TypeError(dU);var uU=!1,FU=!1;aU(UU)?uU=!0:gU(UU)&&(FU=!0,UU=new Uint8Array(UU));var tU,nU,AU,oU=new NU(UU),WU=oU.maxCompressedLength();if(uU?(tU=new Uint8Array(WU),AU=oU.compressToBuffer(tU)):FU?(tU=new ArrayBuffer(WU),nU=new Uint8Array(tU),AU=oU.compressToBuffer(nU)):(tU=Buffer.alloc(WU),AU=oU.compressToBuffer(tU)),!tU.slice){var KU=new Uint8Array(Array.prototype.slice.call(tU,0,AU));if(uU)return KU;if(FU)return KU.buffer;throw new Error("Not implemented")}return tU.slice(0,AU)}},15:(UU,uU)=>{var FU=new Array(15);function tU(UU,uU){return 506832829*UU>>>uU}function aU(UU,uU){return UU[uU]+(UU[uU+1]<<8)+(UU[uU+2]<<16)+(UU[uU+3]<<24)}function gU(UU,uU,FU){return UU[uU]===UU[FU]&&UU[uU+1]===UU[FU+1]&&UU[uU+2]===UU[FU+2]&&UU[uU+3]===UU[FU+3]}function pU(UU,uU,FU,tU,aU){return FU<=60?(tU[aU]=FU-1<<2,aU+=1):FU<256?(tU[aU]=240,tU[aU+1]=FU-1,aU+=2):(tU[aU]=244,tU[aU+1]=FU-1&255,tU[aU+2]=FU-1>>>8,aU+=3),function(UU,uU,FU,tU,aU){var gU;for(gU=0;gU<aU;gU++)FU[tU+gU]=UU[uU+gU]}(UU,uU,tU,aU,FU),aU+FU}function nU(UU,uU,FU,tU){return tU<12&&FU<2048?(UU[uU]=1+(tU-4<<2)+(FU>>>8<<5),UU[uU+1]=255&FU,uU+2):(UU[uU]=2+(tU-1<<2),UU[uU+1]=255&FU,UU[uU+2]=FU>>>8,uU+3)}function NU(UU,uU,FU,tU){for(;tU>=68;)uU=nU(UU,uU,FU,64),tU-=64;return tU>64&&(uU=nU(UU,uU,FU,60),tU-=60),nU(UU,uU,FU,tU)}function dU(UU,uU,nU,dU,AU){for(var oU=1;1<<oU<=nU&&oU<=14;)oU+=1;var WU=32-(oU-=1);"undefined"===typeof FU[oU]&&(FU[oU]=new Uint16Array(1<<oU));var KU,xU=FU[oU];for(KU=0;KU<xU.length;KU++)xU[KU]=0;var LU,eU,bU,qU,CU,vU,iU,sU,GU,PU,hU=uU+nU,EU=uU,yU=uU,cU=!0;if(nU>=15)for(LU=hU-15,bU=tU(aU(UU,uU+=1),WU);cU;){vU=32,qU=uU;do{if(eU=bU,iU=vU>>>5,vU+=1,qU=(uU=qU)+iU,uU>LU){cU=!1;break}bU=tU(aU(UU,qU),WU),CU=EU+xU[eU],xU[eU]=uU-EU}while(!gU(UU,uU,CU));if(!cU)break;AU=pU(UU,yU,uU-yU,dU,AU);do{for(sU=uU,GU=4;uU+GU<hU&&UU[uU+GU]===UU[CU+GU];)GU+=1;if(uU+=GU,AU=NU(dU,AU,sU-CU,GU),yU=uU,uU>=LU){cU=!1;break}xU[tU(aU(UU,uU-1),WU)]=uU-1-EU,CU=EU+xU[PU=tU(aU(UU,uU),WU)],xU[PU]=uU-EU}while(gU(UU,uU,CU));if(!cU)break;bU=tU(aU(UU,uU+=1),WU)}return yU<hU&&(AU=pU(UU,yU,hU-yU,dU,AU)),AU}function AU(UU){this.array=UU}AU.prototype.maxCompressedLength=function(){var UU=this.array.length;return 32+UU+Math.floor(UU/6)},AU.prototype.compressToBuffer=function(UU){var uU,FU=this.array,tU=FU.length,aU=0,gU=0;for(gU=function(UU,uU,FU){do{uU[FU]=127&UU,(UU>>>=7)>0&&(uU[FU]+=128),FU+=1}while(UU>0);return FU}(tU,UU,gU);aU<tU;)gU=dU(FU,aU,uU=Math.min(tU-aU,65536),UU,gU),aU+=uU;return gU},uU.d=AU},10:(UU,uU)=>{var FU=[0,255,65535,16777215,4294967295];function tU(UU,uU,FU,tU,aU){var gU;for(gU=0;gU<aU;gU++)FU[tU+gU]=UU[uU+gU]}function aU(UU,uU,FU,tU){var aU;for(aU=0;aU<tU;aU++)UU[uU+aU]=UU[uU-FU+aU]}function gU(UU){this.array=UU,this.pos=0}gU.prototype.readUncompressedLength=function(){for(var UU,uU,FU=0,tU=0;tU<32&&this.pos<this.array.length;){if(UU=this.array[this.pos],this.pos+=1,(uU=127&UU)<<tU>>>tU!==uU)return-1;if(FU|=uU<<tU,UU<128)return FU;tU+=7}return-1},gU.prototype.uncompressToBuffer=function(UU){for(var uU,gU,pU,nU,NU=this.array,dU=NU.length,AU=this.pos,oU=0;AU<NU.length;)if(uU=NU[AU],AU+=1,0===(3&uU)){if((gU=1+(uU>>>2))>60){if(AU+3>=dU)return!1;pU=gU-60,gU=1+((gU=NU[AU]+(NU[AU+1]<<8)+(NU[AU+2]<<16)+(NU[AU+3]<<24))&FU[pU]),AU+=pU}if(AU+gU>dU)return!1;tU(NU,AU,UU,oU,gU),AU+=gU,oU+=gU}else{switch(3&uU){case 1:gU=4+(uU>>>2&7),nU=NU[AU]+(uU>>>5<<8),AU+=1;break;case 2:if(AU+1>=dU)return!1;gU=1+(uU>>>2),nU=NU[AU]+(NU[AU+1]<<8),AU+=2;break;case 3:if(AU+3>=dU)return!1;gU=1+(uU>>>2),nU=NU[AU]+(NU[AU+1]<<8)+(NU[AU+2]<<16)+(NU[AU+3]<<24),AU+=4}if(0===nU||nU>oU)return!1;aU(UU,oU,nU,gU),oU+=gU}return!0},uU.b=gU}},uU={};var FU=function FU(tU){var aU=uU[tU];if(void 0!==aU)return aU.exports;var gU=uU[tU]={exports:{}};return UU[tU](gU,gU.exports,FU),gU.exports}(7);function tU(UU){const uU=(new TextEncoder).encode(UU);return{bytes:(0,FU.e)(uU),inflatedBytes:uU.byteLength}}const aU=self;self.onmessage=UU=>{const{id:uU,text:FU}=UU.data,gU={id:uU,...tU(FU)};aU.postMessage(gU,[gU.bytes.buffer])}})();', "Worker", void 0, FU.p + "replayDomChunk.worker.44ccb7d7.worker.js")
    }
    class pU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = UU, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(UU) {
        return new Promise(((uU, FU) => {
          var tU;
          const aU = null !== (tU = this.worker) && void 0 !== tU ? tU : this.start();
          if (null === aU) return void FU(this.failure);
          const gU = this.nextId++;
          this.waiting.set(gU, {
            resolve: uU,
            reject: FU
          });
          const pU = {
            id: gU,
            text: UU
          };
          aU.postMessage(pU), this.watchdog ??= this.startWatchdog()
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
          this.worker = new gU
        } catch (UU) {
          return this.broke(`didn't start: ${String(UU)}`), null
        }
        return this.worker.onmessage = UU => {
          const {
            id: uU,
            bytes: FU,
            inflatedBytes: tU
          } = UU.data, aU = this.waiting.get(uU);
          this.waiting.delete(uU), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === aU || void 0 === aU || aU.resolve({
            bytes: FU,
            inflatedBytes: tU
          })
        }, this.worker.onerror = UU => {
          this.broke(UU.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const UU = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - UU > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(UU) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${UU}`), this.fail(new Error(`page recording worker failed: ${UU}`))
      }
      fail(UU) {
        var uU;
        this.failure ??= UU, this.stopWatchdog(), null === (uU = this.worker) || void 0 === uU || uU.terminate(), this.worker = null;
        for (const {
            reject: FU
          }
          of this.waiting.values()) FU(UU);
        this.waiting.clear()
      }
    }
  },
  43235: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    var tU = FU(43237);

    function aU(UU) {
      const uU = (new TextEncoder).encode(UU);
      return {
        bytes: (0, tU.e)(uU),
        inflatedBytes: uU.byteLength
      }
    }
  },
  43258: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU
    });
    const tU = 20;
    let aU = Date.now() - performance.now();

    function gU() {
      const UU = performance.now(),
        uU = Date.now();
      return Math.abs(uU - (UU + aU)) > tU && (aU = uU - UU), UU + aU
    }
  },
  43267: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(43272),
      aU = FU(1437);

    function gU() {
      return {
        segmentUploadUrl: `${aU.clientSideServerUrls.indexUrl}${tU.k}`,
        manifestUrl: `${aU.clientSideServerUrls.indexUrl}${tU.h}`
      }
    }
  },
  43277: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      d: () => pU,
      f: () => gU
    });
    var tU = FU(2044);
    const aU = 32768;

    function gU(UU) {
      return (new TextEncoder).encode(UU).byteLength
    }
    const pU = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(UU, uU, FU, aU) {
        if (this.inFlightBytes + FU > 49152) return await fetch(UU, uU);
        this.inFlightBytes += FU, this.countLabel(aU, 1);
        const gU = () => {
          this.inFlightBytes -= FU, this.countLabel(aU, -1)
        };
        let pU;
        try {
          pU = await fetch(UU, {
            ...uU,
            keepalive: !0
          })
        } catch (NU) {
          var nU;
          if (gU(), null !== (nU = uU.signal) && void 0 !== nU && nU.aborted || (0, tU.c)()) throw NU;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", NU), await fetch(UU, uU)
        }
        return gU(), pU
      }
      isInFlight(UU) {
        var uU;
        return (null !== (uU = this.inFlightLabels.get(UU)) && void 0 !== uU ? uU : 0) > 0
      }
      sendBeacon(UU, uU) {
        const FU = gU(uU);
        return !(this.inFlightBytes + FU > 57344) && this.beaconSent(navigator.sendBeacon(UU, new Blob([uU], {
          type: "text/plain"
        })), FU)
      }
      sendUploadBeacon(UU, uU, FU) {
        return !(this.inFlightBytes + FU > 40960) && this.beaconSent(navigator.sendBeacon(UU, uU), FU)
      }
      countLabel(UU, uU) {
        var FU;
        void 0 !== UU && this.inFlightLabels.set(UU, (null !== (FU = this.inFlightLabels.get(UU)) && void 0 !== FU ? FU : 0) + uU)
      }
      beaconSent(UU, uU) {
        return UU && (this.inFlightBytes += uU, setTimeout((() => {
          this.inFlightBytes -= uU
        }), 1e4)), UU
      }
    }
  },
  43286: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU
    });
    var tU = FU(43277),
      aU = FU(1448);
    const gU = 6e4;
    async function pU(UU, uU) {
      const FU = JSON.stringify(uU);
      try {
        const uU = await tU.d.fetch(UU, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: FU,
          signal: (0, aU.t)(gU)
        }, (0, tU.f)(FU));
        return await async function(UU) {
          if (!UU.ok) return 413 === UU.status ? "refused" : "retryLater";
          const uU = await UU.json();
          return "rejected" in uU ? (console.warn(`Session replay manifest refused: ${uU.reason}`), uU.retryable ? "retryLater" : "refused") : "uploaded"
        }(uU)
      } catch (pU) {
        return console.warn("Session replay manifest upload failed.", pU), "retryLater"
      }
    }
  },
  43295: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      d: () => NU
    });
    var tU = FU(43277);
    const aU = 16384,
      gU = 100,
      pU = (0, tU.f)(',"domSegments":[]');

    function nU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aU;
      const {
        domSegments: nU,
        ...NU
      } = UU.manifest, dU = () => ({
        ...UU,
        manifest: {
          ...NU,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), AU = (0, tU.f)(JSON.stringify(dU())), oU = [];
      let WU = {
          request: dU(),
          items: []
        },
        KU = AU;
      const xU = (UU, uU) => {
          var FU;
          return "domSegments" === uU ? null !== (FU = UU.manifest.domSegments) && void 0 !== FU ? FU : [] : "creatorGrants" === uU ? UU.creatorGrants : UU.manifest[uU]
        },
        LU = (UU, uU, FU) => FU + (UU.length > 0 ? 1 : "domSegments" === uU.list ? pU : 0);
      for (const aU of uU) {
        const UU = (0, tU.f)(JSON.stringify(aU.value));
        let uU = xU(WU.request, aU.list);
        WU.items.length > 0 && (KU + LU(uU, aU, UU) > FU || uU.length >= gU) && (oU.push(WU), WU = {
          request: dU(),
          items: []
        }, KU = AU, uU = xU(WU.request, aU.list)), KU += LU(uU, aU, UU), "domSegments" === aU.list && (WU.request.manifest.domSegments = uU), uU.push(aU.value), WU.items.push(aU)
      }
      return oU.push(WU), oU
    }

    function NU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aU;
      return nU(UU, function(UU) {
        var uU;
        return [...UU.creatorGrants.map((UU => ({
          list: "creatorGrants",
          value: UU
        }))), ...UU.manifest.games.map((UU => ({
          list: "games",
          value: UU
        }))), ...UU.manifest.videoSegments.map((UU => ({
          list: "videoSegments",
          value: UU
        }))), ...UU.manifest.telemetrySegments.map((UU => ({
          list: "telemetrySegments",
          value: UU
        }))), ...(null !== (uU = UU.manifest.domSegments) && void 0 !== uU ? uU : []).map((UU => ({
          list: "domSegments",
          value: UU
        })))]
      }(UU), uU).map((UU => {
        let {
          request: uU
        } = UU;
        return uU
      }))
    }
  },
  43301: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    class tU extends Error {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(UU), this.status = uU, this.storageCode = FU
      }
    }
  },
  43272: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      f: () => NU,
      h: () => aU,
      j: () => gU,
      k: () => tU,
      n: () => pU
    });
    const tU = "/index/replay/segment-upload-url",
      aU = "/index/replay/manifest";
    const gU = 65536;

    function pU(UU) {
      return {
        count: Math.ceil(UU.segmentDurationMs / UU.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * UU.bitrate / 8 * (UU.partDurationMs / 1e3)) + 32768
      }
    }
    const nU = 24576,
      NU = (Math.ceil(nU / 3), 432e5)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);