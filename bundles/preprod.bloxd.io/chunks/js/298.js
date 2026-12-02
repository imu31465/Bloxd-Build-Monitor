export const id = 298;
export const ids = [298];
export const modules = {
  42849: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => jV
    });
    var tV = PV(6045);
    const pV = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];

    function fV(VV) {
      return new Promise(((XV, PV) => {
        VV.onsuccess = () => {
          XV(VV.result)
        }, VV.onerror = () => {
          PV(VV.error)
        }
      }))
    }

    function IV(VV) {
      return new Promise(((XV, PV) => {
        VV.oncomplete = () => {
          XV()
        }, VV.onerror = () => {
          PV(VV.error)
        }, VV.onabort = () => {
          var XV;
          PV(null !== (XV = VV.error) && void 0 !== XV ? XV : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function SV(VV) {
      return IDBKeyRange.bound([VV], [VV, []])
    }

    function gV(VV, XV) {
      return IDBKeyRange.bound([VV, XV], [VV, XV, []])
    }
    class jV {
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
      putRecording(VV) {
        this.write(["recordings"], (XV => {
          XV.objectStore("recordings").put(VV)
        }))
      }
      putVideoSequence(VV, XV, PV) {
        this.write(["recordings", "videoSequences"], (tV => {
          tV.objectStore("recordings").put(VV), tV.objectStore("videoSequences").put({
            recordingId: VV.recordingId,
            segmentId: XV,
            sequence: PV
          })
        }))
      }
      appendVideo(VV, XV) {
        this.write(["videoHeaders", "videoChunks"], (PV => {
          PV.objectStore("videoHeaders").put(VV);
          const tV = PV.objectStore("videoChunks");
          for (const VV of XV) tV.put(VV)
        }))
      }
      putVideoProgress(VV, XV) {
        this.write(["videoProgress", "videoChunks"], (PV => {
          if (PV.objectStore("videoProgress").put(VV), XV > 0) {
            const {
              recordingId: tV,
              segmentId: pV
            } = VV;
            PV.objectStore("videoChunks").delete(IDBKeyRange.bound([tV, pV, 0], [tV, pV, XV], !1, !0))
          }
        }))
      }
      removeVideoChunks(VV, XV) {
        this.write(["videoChunks"], (PV => {
          PV.objectStore("videoChunks").delete(gV(VV, XV))
        }))
      }
      removeVideo(VV, XV) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (PV => {
          PV.objectStore("videoHeaders").delete([VV, XV]), PV.objectStore("videoChunks").delete(gV(VV, XV)), PV.objectStore("videoSequences").delete([VV, XV]), PV.objectStore("videoProgress").delete([VV, XV])
        }))
      }
      putTelemetry(VV) {
        this.write(["telemetry"], (XV => {
          XV.objectStore("telemetry").put(VV)
        }))
      }
      removeTelemetry(VV, XV) {
        this.write(["telemetry"], (PV => {
          PV.objectStore("telemetry").delete([VV, XV])
        }))
      }
      putDom(VV) {
        this.write(["dom"], (XV => {
          XV.objectStore("dom").put(VV)
        }))
      }
      queueDom(VV, XV, PV) {
        this.write(["recordings", "dom", "domTail"], (tV => {
          tV.objectStore("recordings").put(VV), tV.objectStore("dom").put(XV), tV.objectStore("domTail").delete(gV(XV.recordingId, PV))
        }), (tV => {
          console.warn(`Session replay couldn't journal page recording chunk ${XV.sequence}; a closing tab may lose it.`, tV), this.write(["recordings", "domTail"], (tV => {
            tV.objectStore("recordings").put(VV), tV.objectStore("domTail").delete(gV(XV.recordingId, PV))
          }))
        }))
      }
      putDomTail(VV) {
        this.tailRecordings.add(VV.recordingId), this.write(["domTail"], (XV => {
          XV.objectStore("domTail").put(VV)
        }))
      }
      removeDomTail(VV, XV) {
        this.write(["domTail"], (PV => {
          PV.objectStore("domTail").delete(gV(VV, XV))
        }))
      }
      removeDom(VV, XV) {
        this.write(["dom"], (PV => {
          PV.objectStore("dom").delete([VV, XV])
        }))
      }
      async listRecordings() {
        const VV = await this.open();
        return await fV(VV.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(VV) {
        const XV = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
          PV = SV(VV.recordingId),
          tV = VV => fV(XV.objectStore(VV).getAll(PV)),
          [pV, IV, gV, jV, ZV, cV, bV] = await Promise.all([tV("videoHeaders"), tV("videoChunks"), tV("videoSequences"), tV("videoProgress"), tV("telemetry"), tV("dom"), tV("domTail")]);
        return {
          recording: VV,
          telemetry: ZV,
          dom: cV,
          domTails: bV,
          video: pV.map((VV => {
            var XV, PV, tV;
            return {
              header: VV,
              sequence: null !== (XV = null === (PV = gV.find((XV => XV.segmentId === VV.segmentId))) || void 0 === PV ? void 0 : PV.sequence) && void 0 !== XV ? XV : null,
              progress: null !== (tV = jV.find((XV => XV.segmentId === VV.segmentId))) && void 0 !== tV ? tV : null,
              chunks: IV.filter((XV => XV.segmentId === VV.segmentId))
            }
          }))
        }
      }
      async deleteRecording(VV) {
        const XV = (await this.open()).transaction([...pV], "readwrite");
        XV.objectStore("recordings").delete(VV);
        for (const PV of pV.slice(1)) XV.objectStore(PV).delete(SV(VV));
        await IV(XV)
      }
      async forgetSent(VV, XV) {
        const PV = (await this.open()).transaction([...pV], "readwrite"),
          {
            recordingId: tV
          } = VV;
        PV.objectStore("recordings").put(VV);
        for (const pV of XV.videoSegmentIds) PV.objectStore("videoHeaders").delete([tV, pV]), PV.objectStore("videoChunks").delete(gV(tV, pV)), PV.objectStore("videoSequences").delete([tV, pV]), PV.objectStore("videoProgress").delete([tV, pV]);
        for (const pV of XV.telemetrySequences) PV.objectStore("telemetry").delete([tV, pV]);
        for (const pV of XV.domSequences) PV.objectStore("dom").delete([tV, pV]);
        for (const pV of XV.domTailChunks) PV.objectStore("domTail").delete(gV(tV, pV));
        await IV(PV)
      }
      write(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VV => {
          this.fail(VV)
        };
        if (this.failed) return;
        const tV = tV => {
          try {
            var pV;
            const fV = tV.transaction(VV, "readwrite");
            XV(fV), null === (pV = fV.commit) || void 0 === pV || pV.call(fV), IV(fV).catch(PV)
          } catch (fV) {
            PV(fV)
          }
        };
        null === this.db ? this.open().then(tV, (VV => {
          this.fail(VV)
        })) : tV(this.db)
      }
      fail(VV) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", VV), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const VV = VV => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", VV)
        };
        try {
          const XV = this.db.transaction(["domTail"], "readwrite");
          for (const VV of this.tailRecordings) XV.objectStore("domTail").delete(SV(VV));
          IV(XV).catch(VV)
        } catch (XV) {
          VV(XV)
        }
      }
      open() {
        return this.opening ??= new Promise(((VV, XV) => {
          const PV = indexedDB.open(tV.k, 4);
          PV.onupgradeneeded = VV => {
            const XV = PV.result;
            VV.oldVersion < 1 && (XV.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), XV.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), XV.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), XV.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), XV.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), VV.oldVersion < 2 && XV.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), VV.oldVersion < 3 && XV.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), XV.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            })
          };
          let pV = !1;
          PV.onblocked = () => {
            pV = !0, XV(new Error("An older tab holds the upload journal at an earlier version"))
          }, PV.onsuccess = () => {
            pV ? PV.result.close() : (this.db = PV.result, this.db.onversionchange = () => {
              var VV;
              this.dropTails(), null === (VV = this.db) || void 0 === VV || VV.close(), this.db = null, this.opening = null
            }, VV(PV.result))
          }, PV.onerror = () => {
            XV(PV.error)
          }
        })), this.opening
      }
    }
  },
  42825: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => gV,
      d: () => fV,
      g: () => SV
    });
    var tV = PV(42810);
    const pV = new TextEncoder;

    function fV(VV, XV) {
      return new Blob([pV.encode(`${JSON.stringify(VV)}\n`), XV], {
        type: "text/plain"
      })
    }
    class IV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = VV, this.relay = XV, this.nowMs = PV, this.refused = !1, this.skipUntilMs = 0
      }
      async send(VV, XV, PV, pV, IV) {
        if (this.goesDirect(XV, PV)) return null;
        const SV = fV({
            token: this.token,
            contentType: PV,
            target: VV
          }, XV),
          gV = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: SV,
            signal: pV
          };
        let jV;
        try {
          const VV = XV.byteLength <= tV.c ? await tV.g.fetch(this.relay.url, gV, SV.size, PV) : await fetch(this.relay.url, gV);
          if (!VV.ok) throw new Error(`HTTP ${VV.status}`);
          if (jV = await VV.json(), "refused" !== jV.outcome && ("forwarded" !== jV.outcome || !Number.isInteger(jV.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(jV)}`)
        } catch (ZV) {
          if (!0 === (null === IV || void 0 === IV ? void 0 : IV.aborted)) throw ZV;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", ZV), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === jV.outcome ? (console.info(`Session replay's part joiner refused to relay (${jV.reason}); uploading straight to storage.`), this.refused = !0, null) : jV.status
      }
      beacon(VV, XV, PV, tV) {
        if (this.goesDirect(XV, PV)) return null;
        const pV = fV({
          token: this.token,
          contentType: PV,
          target: VV
        }, XV);
        return tV.sendUploadBeacon(this.relay.url, pV, pV.size)
      }
      goesDirect(VV, XV) {
        return this.refused || this.nowMs() < this.skipUntilMs || VV.byteLength > this.relay.maxBytes || "video/mp4" === XV
      }
    }

    function SV(VV) {
      return void 0 === (null === VV || void 0 === VV ? void 0 : VV.relay) ? null : new IV(VV.token, VV.relay)
    }
    class gV {
      constructor() {
        this.relays = new Map
      }
      for (VV) {
        let XV = this.relays.get(VV.recordingId);
        return void 0 === XV && (XV = SV(VV.partJoiner), this.relays.set(VV.recordingId, XV)), XV
      }
    }
  },
  42834: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => LV,
      g: () => kV,
      k: () => gV
    });
    var tV = PV(42810),
      pV = PV(1360),
      fV = PV(42829);
    const IV = 1024;

    function SV(VV) {
      return 6e4 + Math.ceil(VV / 16384 * 1e3)
    }

    function gV(VV, XV, PV) {
      const pV = new FormData;
      let fV = XV.byteLength + IV;
      for (const [IV, SV] of Object.entries(VV.fields)) pV.append(IV, SV), fV += (0, tV.j)(IV) + (0, tV.j)(SV);
      return pV.append("file", new Blob([XV], {
        type: PV
      })), {
        form: pV,
        byteLength: fV
      }
    }

    function jV(VV, XV, PV) {
      return new fV.b(`Segment ${VV} failed with ${XV}${null===PV?"":` (${PV})`}`, XV, PV)
    }

    function ZV(VV) {
      if (VV < 200 || VV > 299) throw jV("POST", VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function cV(VV, XV) {
      if ((VV < 200 || VV > 299) && (!XV || 412 !== VV)) throw jV("PUT", VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function bV(VV) {
      var XV, PV;
      if (VV.ok) return null;
      let tV;
      try {
        tV = await VV.text()
      } catch (pV) {
        return console.warn("Session replay couldn't read storage's error answer", pV), null
      }
      return null !== (XV = null === (PV = /<Code>([^<]+)<\/Code>/.exec(tV)) || void 0 === PV ? void 0 : PV[1]) && void 0 !== XV ? XV : null
    }
    class kV {
      constructor(VV) {
        var XV;
        let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = VV, this.deadline = void 0, this.relay = void 0, this.deadline = PV.deadline, this.relay = null !== (XV = PV.relay) && void 0 !== XV ? XV : null
      }
      requestPutUrl(VV) {
        return this.presign(VV)
      }
      requestPostTargets(VV) {
        return this.presign(VV)
      }
      async presign(VV) {
        const XV = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(VV),
          signal: this.signal(6e4)
        });
        if (!XV.ok) throw new fV.b(`Segment presign failed with ${XV.status}`, XV.status);
        return await XV.json()
      }
      async put(VV, XV, PV, pV) {
        const fV = await this.sendThroughRelay({
          method: "PUT",
          url: VV,
          ifNoneMatch: pV
        }, XV, PV);
        if (null !== fV) return void cV(fV, pV);
        const IV = {
            method: "PUT",
            headers: {
              "Content-Type": PV,
              ...pV ? {
                "If-None-Match": "*"
              } : {}
            },
            body: XV,
            signal: this.signal(SV(XV.byteLength))
          },
          gV = XV.byteLength <= tV.c ? await tV.g.fetch(VV, IV, XV.byteLength, PV) : await fetch(VV, IV);
        cV(gV.status, pV, await bV(gV))
      }
      async post(VV, XV, PV) {
        const pV = await this.sendThroughRelay({
          method: "POST",
          url: VV.url,
          fields: VV.fields
        }, XV, PV);
        if (null !== pV) return void ZV(pV);
        const {
          form: fV,
          byteLength: IV
        } = gV(VV, XV, PV), jV = {
          method: "POST",
          body: fV,
          signal: this.signal(SV(IV))
        }, cV = IV <= tV.c ? await tV.g.fetch(VV.url, jV, IV, PV) : await fetch(VV.url, jV);
        ZV(cV.status, await bV(cV))
      }
      async sendThroughRelay(VV, XV, PV) {
        return null === this.relay ? null : await this.relay.send(VV, XV, PV, this.signal(SV(XV.byteLength)), this.deadline)
      }
      signal(VV) {
        const XV = (0, pV.z)(VV);
        return void 0 === this.deadline ? XV : (0, pV.o)([this.deadline, XV])
      }
    }
    class LV {
      async requestPutUrl(VV) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(VV) {
        return {
          targets: Array.from({
            length: VV.parts.count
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
  42790: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV
    });
    var tV = PV(38690),
      pV = PV.n(tV);

    function fV() {
      return pV()('(()=>{var VV={14:(VV,XV,PV)=>{function tV(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function pV(VV){return VV instanceof Uint8Array&&(!tV()||!Buffer.isBuffer(VV))}function fV(VV){return VV instanceof ArrayBuffer}function IV(VV){return!!tV()&&Buffer.isBuffer(VV)}var SV=PV(22).b,gV=PV(31).e,jV="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";XV.d=function(VV){if(!pV(VV)&&!fV(VV)&&!IV(VV))throw new TypeError(jV);var XV=!1,PV=!1;pV(VV)?XV=!0:fV(VV)&&(PV=!0,VV=new Uint8Array(VV));var tV,SV,ZV,cV=new gV(VV),bV=cV.maxCompressedLength();if(XV?(tV=new Uint8Array(bV),ZV=cV.compressToBuffer(tV)):PV?(tV=new ArrayBuffer(bV),SV=new Uint8Array(tV),ZV=cV.compressToBuffer(SV)):(tV=Buffer.alloc(bV),ZV=cV.compressToBuffer(tV)),!tV.slice){var kV=new Uint8Array(Array.prototype.slice.call(tV,0,ZV));if(XV)return kV;if(PV)return kV.buffer;throw new Error("Not implemented")}return tV.slice(0,ZV)}},31:(VV,XV)=>{var PV=new Array(15);function tV(VV,XV){return 506832829*VV>>>XV}function pV(VV,XV){return VV[XV]+(VV[XV+1]<<8)+(VV[XV+2]<<16)+(VV[XV+3]<<24)}function fV(VV,XV,PV){return VV[XV]===VV[PV]&&VV[XV+1]===VV[PV+1]&&VV[XV+2]===VV[PV+2]&&VV[XV+3]===VV[PV+3]}function IV(VV,XV,PV,tV,pV){return PV<=60?(tV[pV]=PV-1<<2,pV+=1):PV<256?(tV[pV]=240,tV[pV+1]=PV-1,pV+=2):(tV[pV]=244,tV[pV+1]=PV-1&255,tV[pV+2]=PV-1>>>8,pV+=3),function(VV,XV,PV,tV,pV){var fV;for(fV=0;fV<pV;fV++)PV[tV+fV]=VV[XV+fV]}(VV,XV,tV,pV,PV),pV+PV}function SV(VV,XV,PV,tV){return tV<12&&PV<2048?(VV[XV]=1+(tV-4<<2)+(PV>>>8<<5),VV[XV+1]=255&PV,XV+2):(VV[XV]=2+(tV-1<<2),VV[XV+1]=255&PV,VV[XV+2]=PV>>>8,XV+3)}function gV(VV,XV,PV,tV){for(;tV>=68;)XV=SV(VV,XV,PV,64),tV-=64;return tV>64&&(XV=SV(VV,XV,PV,60),tV-=60),SV(VV,XV,PV,tV)}function jV(VV,XV,SV,jV,ZV){for(var cV=1;1<<cV<=SV&&cV<=14;)cV+=1;var bV=32-(cV-=1);"undefined"===typeof PV[cV]&&(PV[cV]=new Uint16Array(1<<cV));var kV,LV=PV[cV];for(kV=0;kV<LV.length;kV++)LV[kV]=0;var TV,wV,nV,eV,sV,YV,UV,CV,lV,EV,OV=XV+SV,FV=XV,KV=XV,rV=!0;if(SV>=15)for(TV=OV-15,nV=tV(pV(VV,XV+=1),bV);rV;){YV=32,eV=XV;do{if(wV=nV,UV=YV>>>5,YV+=1,eV=(XV=eV)+UV,XV>TV){rV=!1;break}nV=tV(pV(VV,eV),bV),sV=FV+LV[wV],LV[wV]=XV-FV}while(!fV(VV,XV,sV));if(!rV)break;ZV=IV(VV,KV,XV-KV,jV,ZV);do{for(CV=XV,lV=4;XV+lV<OV&&VV[XV+lV]===VV[sV+lV];)lV+=1;if(XV+=lV,ZV=gV(jV,ZV,CV-sV,lV),KV=XV,XV>=TV){rV=!1;break}LV[tV(pV(VV,XV-1),bV)]=XV-1-FV,sV=FV+LV[EV=tV(pV(VV,XV),bV)],LV[EV]=XV-FV}while(fV(VV,XV,sV));if(!rV)break;nV=tV(pV(VV,XV+=1),bV)}return KV<OV&&(ZV=IV(VV,KV,OV-KV,jV,ZV)),ZV}function ZV(VV){this.array=VV}ZV.prototype.maxCompressedLength=function(){var VV=this.array.length;return 32+VV+Math.floor(VV/6)},ZV.prototype.compressToBuffer=function(VV){var XV,PV=this.array,tV=PV.length,pV=0,fV=0;for(fV=function(VV,XV,PV){do{XV[PV]=127&VV,(VV>>>=7)>0&&(XV[PV]+=128),PV+=1}while(VV>0);return PV}(tV,VV,fV);pV<tV;)fV=jV(PV,pV,XV=Math.min(tV-pV,65536),VV,fV),pV+=XV;return fV},XV.e=ZV},22:(VV,XV)=>{var PV=[0,255,65535,16777215,4294967295];function tV(VV,XV,PV,tV,pV){var fV;for(fV=0;fV<pV;fV++)PV[tV+fV]=VV[XV+fV]}function pV(VV,XV,PV,tV){var pV;for(pV=0;pV<tV;pV++)VV[XV+pV]=VV[XV-PV+pV]}function fV(VV){this.array=VV,this.pos=0}fV.prototype.readUncompressedLength=function(){for(var VV,XV,PV=0,tV=0;tV<32&&this.pos<this.array.length;){if(VV=this.array[this.pos],this.pos+=1,(XV=127&VV)<<tV>>>tV!==XV)return-1;if(PV|=XV<<tV,VV<128)return PV;tV+=7}return-1},fV.prototype.uncompressToBuffer=function(VV){for(var XV,fV,IV,SV,gV=this.array,jV=gV.length,ZV=this.pos,cV=0;ZV<gV.length;)if(XV=gV[ZV],ZV+=1,0===(3&XV)){if((fV=1+(XV>>>2))>60){if(ZV+3>=jV)return!1;IV=fV-60,fV=1+((fV=gV[ZV]+(gV[ZV+1]<<8)+(gV[ZV+2]<<16)+(gV[ZV+3]<<24))&PV[IV]),ZV+=IV}if(ZV+fV>jV)return!1;tV(gV,ZV,VV,cV,fV),ZV+=fV,cV+=fV}else{switch(3&XV){case 1:fV=4+(XV>>>2&7),SV=gV[ZV]+(XV>>>5<<8),ZV+=1;break;case 2:if(ZV+1>=jV)return!1;fV=1+(XV>>>2),SV=gV[ZV]+(gV[ZV+1]<<8),ZV+=2;break;case 3:if(ZV+3>=jV)return!1;fV=1+(XV>>>2),SV=gV[ZV]+(gV[ZV+1]<<8)+(gV[ZV+2]<<16)+(gV[ZV+3]<<24),ZV+=4}if(0===SV||SV>cV)return!1;pV(VV,cV,SV,fV),cV+=fV}return!0},XV.b=fV}},XV={};var PV=function PV(tV){var pV=XV[tV];if(void 0!==pV)return pV.exports;var fV=XV[tV]={exports:{}};return VV[tV](fV,fV.exports,PV),fV.exports}(14);function tV(VV){const XV=(new TextEncoder).encode(VV);return{bytes:(0,PV.d)(XV),inflatedBytes:XV.byteLength}}const pV=self;self.onmessage=VV=>{const{id:XV,text:PV}=VV.data,fV={id:XV,...tV(PV)};pV.postMessage(fV,[fV.bytes.buffer])}})();', "Worker", void 0, PV.p + "replayDomChunk.worker.fa3358c8.worker.js")
    }
    class IV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = VV, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(VV) {
        return new Promise(((XV, PV) => {
          var tV;
          const pV = null !== (tV = this.worker) && void 0 !== tV ? tV : this.start();
          if (null === pV) return void PV(this.failure);
          const fV = this.nextId++;
          this.waiting.set(fV, {
            resolve: XV,
            reject: PV
          });
          const IV = {
            id: fV,
            text: VV
          };
          pV.postMessage(IV), this.watchdog ??= this.startWatchdog()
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
          this.worker = new fV
        } catch (VV) {
          return this.broke(`didn't start: ${String(VV)}`), null
        }
        return this.worker.onmessage = VV => {
          const {
            id: XV,
            bytes: PV,
            inflatedBytes: tV
          } = VV.data, pV = this.waiting.get(XV);
          this.waiting.delete(XV), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === pV || void 0 === pV || pV.resolve({
            bytes: PV,
            inflatedBytes: tV
          })
        }, this.worker.onerror = VV => {
          this.broke(VV.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const VV = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - VV > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(VV) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${VV}`), this.fail(new Error(`page recording worker failed: ${VV}`))
      }
      fail(VV) {
        var XV;
        this.failure ??= VV, this.stopWatchdog(), null === (XV = this.worker) || void 0 === XV || XV.terminate(), this.worker = null;
        for (const {
            reject: PV
          }
          of this.waiting.values()) PV(VV);
        this.waiting.clear()
      }
    }
  },
  42775: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV
    });
    var tV = PV(42779);

    function pV(VV) {
      const XV = (new TextEncoder).encode(VV);
      return {
        bytes: (0, tV.e)(XV),
        inflatedBytes: XV.byteLength
      }
    }
  },
  42796: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    const tV = 20;
    let pV = Date.now() - performance.now();

    function fV() {
      const VV = performance.now(),
        XV = Date.now();
      return Math.abs(XV - (VV + pV)) > tV && (pV = XV - VV), VV + pV
    }
  },
  42798: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(42803),
      pV = PV(1351);

    function fV() {
      return {
        segmentUploadUrl: `${pV.clientSideServerUrls.indexUrl}${tV.l}`,
        manifestUrl: `${pV.clientSideServerUrls.indexUrl}${tV.h}`
      }
    }
  },
  42810: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      g: () => fV,
      j: () => pV
    });
    const tV = 32768;

    function pV(VV) {
      return (new TextEncoder).encode(VV).byteLength
    }
    const fV = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(VV, XV, PV, tV) {
        if (this.inFlightBytes + PV > 49152) return await fetch(VV, XV);
        this.inFlightBytes += PV, this.countLabel(tV, 1);
        const pV = () => {
          this.inFlightBytes -= PV, this.countLabel(tV, -1)
        };
        let fV;
        try {
          fV = await fetch(VV, {
            ...XV,
            keepalive: !0
          })
        } catch (SV) {
          var IV;
          if (pV(), null !== (IV = XV.signal) && void 0 !== IV && IV.aborted) throw SV;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", SV), await fetch(VV, XV)
        }
        return pV(), fV
      }
      isInFlight(VV) {
        var XV;
        return (null !== (XV = this.inFlightLabels.get(VV)) && void 0 !== XV ? XV : 0) > 0
      }
      sendBeacon(VV, XV) {
        const PV = pV(XV);
        return !(this.inFlightBytes + PV > 57344) && this.beaconSent(navigator.sendBeacon(VV, new Blob([XV], {
          type: "text/plain"
        })), PV)
      }
      sendUploadBeacon(VV, XV, PV) {
        return !(this.inFlightBytes + PV > 40960) && this.beaconSent(navigator.sendBeacon(VV, XV), PV)
      }
      countLabel(VV, XV) {
        var PV;
        void 0 !== VV && this.inFlightLabels.set(VV, (null !== (PV = this.inFlightLabels.get(VV)) && void 0 !== PV ? PV : 0) + XV)
      }
      beaconSent(VV, XV) {
        return VV && (this.inFlightBytes += XV, setTimeout((() => {
          this.inFlightBytes -= XV
        }), 1e4)), VV
      }
    }
  },
  42815: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV
    });
    var tV = PV(42810),
      pV = PV(1360);
    const fV = 6e4;
    async function IV(VV, XV) {
      const PV = JSON.stringify(XV);
      try {
        const XV = await tV.g.fetch(VV, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: PV,
          signal: (0, pV.z)(fV)
        }, (0, tV.j)(PV));
        return await async function(VV) {
          if (!VV.ok) return 413 === VV.status ? "refused" : "retryLater";
          const XV = await VV.json();
          return "rejected" in XV ? (console.warn(`Session replay manifest refused: ${XV.reason}`), XV.retryable ? "retryLater" : "refused") : "uploaded"
        }(XV)
      } catch (IV) {
        return console.warn("Session replay manifest upload failed.", IV), "retryLater"
      }
    }
  },
  42819: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      f: () => gV
    });
    var tV = PV(42810);
    const pV = 16384,
      fV = 100,
      IV = (0, tV.j)(',"domSegments":[]');

    function SV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pV;
      const {
        domSegments: SV,
        ...gV
      } = VV.manifest, jV = () => ({
        ...VV,
        manifest: {
          ...gV,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), ZV = (0, tV.j)(JSON.stringify(jV())), cV = [];
      let bV = {
          request: jV(),
          items: []
        },
        kV = ZV;
      const LV = (VV, XV) => {
          var PV;
          return "domSegments" === XV ? null !== (PV = VV.manifest.domSegments) && void 0 !== PV ? PV : [] : "creatorGrants" === XV ? VV.creatorGrants : VV.manifest[XV]
        },
        TV = (VV, XV, PV) => PV + (VV.length > 0 ? 1 : "domSegments" === XV.list ? IV : 0);
      for (const pV of XV) {
        const VV = (0, tV.j)(JSON.stringify(pV.value));
        let XV = LV(bV.request, pV.list);
        bV.items.length > 0 && (kV + TV(XV, pV, VV) > PV || XV.length >= fV) && (cV.push(bV), bV = {
          request: jV(),
          items: []
        }, kV = ZV, XV = LV(bV.request, pV.list)), kV += TV(XV, pV, VV), "domSegments" === pV.list && (bV.request.manifest.domSegments = XV), XV.push(pV.value), bV.items.push(pV)
      }
      return cV.push(bV), cV
    }

    function gV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pV;
      return SV(VV, function(VV) {
        var XV;
        return [...VV.creatorGrants.map((VV => ({
          list: "creatorGrants",
          value: VV
        }))), ...VV.manifest.games.map((VV => ({
          list: "games",
          value: VV
        }))), ...VV.manifest.videoSegments.map((VV => ({
          list: "videoSegments",
          value: VV
        }))), ...VV.manifest.telemetrySegments.map((VV => ({
          list: "telemetrySegments",
          value: VV
        }))), ...(null !== (XV = VV.manifest.domSegments) && void 0 !== XV ? XV : []).map((VV => ({
          list: "domSegments",
          value: VV
        })))]
      }(VV), XV).map((VV => {
        let {
          request: XV
        } = VV;
        return XV
      }))
    }
  },
  42829: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    class tV extends Error {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(VV), this.status = XV, this.storageCode = PV
      }
    }
  },
  42803: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      f: () => gV,
      h: () => pV,
      k: () => fV,
      l: () => tV,
      p: () => IV
    });
    const tV = "/index/replay/segment-upload-url",
      pV = "/index/replay/manifest";
    const fV = 65536;

    function IV(VV) {
      return {
        count: Math.ceil(VV.segmentDurationMs / VV.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * VV.bitrate / 8 * (VV.partDurationMs / 1e3)) + 32768
      }
    }
    const SV = 24576,
      gV = (Math.ceil(SV / 3), 432e5)
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);