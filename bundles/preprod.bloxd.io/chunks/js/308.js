export const id = 308;
export const ids = [308];
export const modules = {
  40896: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => oT
    });
    var dT = NT(6783);
    const yT = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function rT(TT) {
      return new Promise(((wT, NT) => {
        TT.onsuccess = () => {
          wT(TT.result)
        }, TT.onerror = () => {
          NT(TT.error)
        }
      }))
    }

    function xT(TT) {
      return new Promise(((wT, NT) => {
        TT.oncomplete = () => {
          wT()
        }, TT.onerror = () => {
          NT(TT.error)
        }, TT.onabort = () => {
          var wT;
          NT(null !== (wT = TT.error) && void 0 !== wT ? wT : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function YT(TT) {
      return IDBKeyRange.bound([TT], [TT, []])
    }

    function GT(TT, wT) {
      return IDBKeyRange.bound([TT, wT], [TT, wT, []])
    }
    class oT {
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
      putRecording(TT) {
        this.write(["recordings"], (wT => {
          wT.objectStore("recordings").put(TT)
        }))
      }
      putVideoSequence(TT, wT, NT) {
        this.write(["recordings", "videoSequences"], (dT => {
          dT.objectStore("recordings").put(TT), dT.objectStore("videoSequences").put({
            recordingId: TT.recordingId,
            segmentId: wT,
            sequence: NT
          })
        }))
      }
      appendVideo(TT, wT) {
        this.write(["videoHeaders", "videoChunks"], (NT => {
          NT.objectStore("videoHeaders").put(TT);
          const dT = NT.objectStore("videoChunks");
          for (const TT of wT) dT.put(TT)
        }))
      }
      putVideoProgress(TT, wT) {
        this.write(["videoProgress", "videoChunks"], (NT => {
          if (NT.objectStore("videoProgress").put(TT), wT > 0) {
            const {
              recordingId: dT,
              segmentId: yT
            } = TT;
            NT.objectStore("videoChunks").delete(IDBKeyRange.bound([dT, yT, 0], [dT, yT, wT], !1, !0))
          }
        }))
      }
      removeVideoChunks(TT, wT) {
        this.write(["videoChunks"], (NT => {
          NT.objectStore("videoChunks").delete(GT(TT, wT))
        }))
      }
      removeVideo(TT, wT) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (NT => {
          NT.objectStore("videoHeaders").delete([TT, wT]), NT.objectStore("videoChunks").delete(GT(TT, wT)), NT.objectStore("videoSequences").delete([TT, wT]), NT.objectStore("videoProgress").delete([TT, wT])
        }))
      }
      putTelemetry(TT) {
        this.write(["telemetry"], (wT => {
          wT.objectStore("telemetry").put(TT)
        }))
      }
      removeTelemetry(TT, wT) {
        this.write(["telemetry"], (NT => {
          NT.objectStore("telemetry").delete([TT, wT])
        }))
      }
      putDom(TT) {
        this.write(["dom"], (wT => {
          wT.objectStore("dom").put(TT)
        }))
      }
      queueDom(TT, wT, NT) {
        this.write(["recordings", "dom", "domTail"], (dT => {
          dT.objectStore("recordings").put(TT), dT.objectStore("dom").put(wT), dT.objectStore("domTail").delete(GT(wT.recordingId, NT))
        }), (dT => {
          console.warn(`Session replay couldn't journal page recording chunk ${wT.sequence}; a closing tab may lose it.`, dT), this.write(["recordings", "domTail"], (dT => {
            dT.objectStore("recordings").put(TT), dT.objectStore("domTail").delete(GT(wT.recordingId, NT))
          }))
        }))
      }
      putDomTail(TT) {
        this.tailRecordings.add(TT.recordingId), this.write(["domTail"], (wT => {
          wT.objectStore("domTail").put(TT)
        }))
      }
      removeDomTail(TT, wT) {
        this.write(["domTail"], (NT => {
          NT.objectStore("domTail").delete(GT(TT, wT))
        }))
      }
      removeDom(TT, wT) {
        this.write(["dom"], (NT => {
          NT.objectStore("dom").delete([TT, wT])
        }))
      }
      putTimeline(TT) {
        this.write(["timeline"], (wT => {
          wT.objectStore("timeline").put(TT)
        }))
      }
      removeTimeline(TT, wT) {
        0 !== wT.length && this.write(["timeline"], (NT => {
          const dT = NT.objectStore("timeline");
          for (const yT of wT) dT.delete([TT, yT])
        }))
      }
      async listRecordings() {
        const TT = await this.open();
        return await rT(TT.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(TT) {
        const wT = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          NT = YT(TT.recordingId),
          dT = TT => rT(wT.objectStore(TT).getAll(NT)),
          [yT, xT, GT, oT, VT, hT, mT, WT] = await Promise.all([dT("videoHeaders"), dT("videoChunks"), dT("videoSequences"), dT("videoProgress"), dT("telemetry"), dT("dom"), dT("domTail"), dT("timeline")]);
        return {
          recording: TT,
          telemetry: VT,
          dom: hT,
          domTails: mT,
          timeline: WT,
          video: yT.map((TT => {
            var wT, NT, dT;
            return {
              header: TT,
              sequence: null !== (wT = null === (NT = GT.find((wT => wT.segmentId === TT.segmentId))) || void 0 === NT ? void 0 : NT.sequence) && void 0 !== wT ? wT : null,
              progress: null !== (dT = oT.find((wT => wT.segmentId === TT.segmentId))) && void 0 !== dT ? dT : null,
              chunks: xT.filter((wT => wT.segmentId === TT.segmentId))
            }
          }))
        }
      }
      async deleteRecording(TT) {
        const wT = (await this.open()).transaction([...yT], "readwrite");
        wT.objectStore("recordings").delete(TT);
        for (const NT of yT.slice(1)) wT.objectStore(NT).delete(YT(TT));
        await xT(wT)
      }
      async forgetSent(TT, wT) {
        const NT = (await this.open()).transaction([...yT], "readwrite"),
          {
            recordingId: dT
          } = TT;
        NT.objectStore("recordings").put(TT);
        for (const yT of wT.videoSegmentIds) NT.objectStore("videoHeaders").delete([dT, yT]), NT.objectStore("videoChunks").delete(GT(dT, yT)), NT.objectStore("videoSequences").delete([dT, yT]), NT.objectStore("videoProgress").delete([dT, yT]);
        for (const yT of wT.telemetrySequences) NT.objectStore("telemetry").delete([dT, yT]);
        for (const yT of wT.domSequences) NT.objectStore("dom").delete([dT, yT]);
        for (const yT of wT.domTailChunks) NT.objectStore("domTail").delete(GT(dT, yT));
        for (const yT of wT.timelineUuids) NT.objectStore("timeline").delete([dT, yT]);
        await xT(NT)
      }
      write(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TT => {
          this.fail(TT)
        };
        if (this.failed) return;
        const dT = dT => {
          try {
            var yT;
            const rT = dT.transaction(TT, "readwrite");
            wT(rT), null === (yT = rT.commit) || void 0 === yT || yT.call(rT), xT(rT).catch(NT)
          } catch (rT) {
            NT(rT)
          }
        };
        null === this.db ? this.open().then(dT, (TT => {
          this.fail(TT)
        })) : dT(this.db)
      }
      fail(TT) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", TT), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const TT = TT => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", TT)
        };
        try {
          const wT = this.db.transaction(["domTail"], "readwrite");
          for (const TT of this.tailRecordings) wT.objectStore("domTail").delete(YT(TT));
          xT(wT).catch(TT)
        } catch (wT) {
          TT(wT)
        }
      }
      open() {
        return this.opening ??= new Promise(((TT, wT) => {
          const NT = indexedDB.open(dT.m, 5);
          NT.onupgradeneeded = TT => {
            const wT = NT.result;
            TT.oldVersion < 1 && (wT.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), wT.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), wT.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), wT.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), wT.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), TT.oldVersion < 2 && wT.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), TT.oldVersion < 3 && wT.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), TT.oldVersion < 4 && wT.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), wT.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let yT = !1;
          NT.onblocked = () => {
            yT = !0, wT(new Error("An older tab holds the upload journal at an earlier version"))
          }, NT.onsuccess = () => {
            yT ? NT.result.close() : (this.db = NT.result, this.db.onversionchange = () => {
              var TT;
              this.dropTails(), null === (TT = this.db) || void 0 === TT || TT.close(), this.db = null, this.opening = null
            }, TT(NT.result))
          }, NT.onerror = () => {
            wT(NT.error)
          }
        })), this.opening
      }
    }
  },
  40858: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => GT,
      e: () => rT,
      g: () => YT
    });
    var dT = NT(40841);
    const yT = new TextEncoder;

    function rT(TT, wT) {
      return new Blob([yT.encode(`${JSON.stringify(TT)}\n`), wT], {
        type: "text/plain"
      })
    }
    class xT {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = TT, this.relay = wT, this.nowMs = NT, this.refused = !1, this.skipUntilMs = 0
      }
      async send(TT, wT, NT, yT, xT) {
        if (this.goesDirect(wT, NT)) return null;
        const YT = rT({
            token: this.token,
            contentType: NT,
            target: TT
          }, wT),
          GT = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: YT,
            signal: yT
          };
        let oT;
        try {
          const TT = wT.byteLength <= dT.e ? await dT.i.fetch(this.relay.url, GT, YT.size, NT) : await fetch(this.relay.url, GT);
          if (!TT.ok) throw new Error(`HTTP ${TT.status}`);
          if (oT = await TT.json(), "refused" !== oT.outcome && ("forwarded" !== oT.outcome || !Number.isInteger(oT.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(oT)}`)
        } catch (VT) {
          if (!0 === (null === xT || void 0 === xT ? void 0 : xT.aborted)) throw VT;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", VT), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === oT.outcome ? (console.info(`Session replay's part joiner refused to relay (${oT.reason}); uploading straight to storage.`), this.refused = !0, null) : oT.status
      }
      beacon(TT, wT, NT, dT) {
        if (this.goesDirect(wT, NT)) return null;
        const yT = rT({
          token: this.token,
          contentType: NT,
          target: TT
        }, wT);
        return dT.sendUploadBeacon(this.relay.url, yT, yT.size)
      }
      goesDirect(TT, wT) {
        return this.refused || this.nowMs() < this.skipUntilMs || TT.byteLength > this.relay.maxBytes || "video/mp4" === wT
      }
    }

    function YT(TT) {
      return void 0 === (null === TT || void 0 === TT ? void 0 : TT.relay) ? null : new xT(TT.token, TT.relay)
    }
    class GT {
      constructor() {
        this.relays = new Map
      }
      for (TT) {
        let wT = this.relays.get(TT.recordingId);
        return void 0 === wT && (wT = YT(TT.partJoiner), this.relays.set(TT.recordingId, wT)), wT
      }
    }
  },
  40870: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => BT,
      e: () => WT,
      i: () => GT
    });
    var dT = NT(40841),
      yT = NT(1444),
      rT = NT(40864);
    const xT = 1024;

    function YT(TT) {
      return 6e4 + Math.ceil(TT / 16384 * 1e3)
    }

    function GT(TT, wT, NT) {
      const yT = new FormData;
      let rT = wT.byteLength + xT;
      for (const [xT, YT] of Object.entries(TT.fields)) yT.append(xT, YT), rT += (0, dT.k)(xT) + (0, dT.k)(YT);
      return yT.append("file", new Blob([wT], {
        type: NT
      })), {
        form: yT,
        byteLength: rT
      }
    }

    function oT(TT, wT, NT) {
      return new rT.d(`Segment ${TT} failed with ${wT}${null===NT?"":` (${NT})`}`, wT, NT)
    }

    function VT(TT) {
      if (TT < 200 || TT > 299) throw oT("POST", TT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function hT(TT, wT) {
      if ((TT < 200 || TT > 299) && (!wT || 412 !== TT)) throw oT("PUT", TT, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function mT(TT) {
      var wT, NT;
      if (TT.ok) return null;
      let dT;
      try {
        dT = await TT.text()
      } catch (yT) {
        return console.warn("Session replay couldn't read storage's error answer", yT), null
      }
      return null !== (wT = null === (NT = /<Code>([^<]+)<\/Code>/.exec(dT)) || void 0 === NT ? void 0 : NT[1]) && void 0 !== wT ? wT : null
    }
    class WT {
      constructor(TT) {
        var wT;
        let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = TT, this.deadline = void 0, this.relay = void 0, this.deadline = NT.deadline, this.relay = null !== (wT = NT.relay) && void 0 !== wT ? wT : null
      }
      requestPutUrl(TT) {
        return this.presign(TT)
      }
      requestPostTargets(TT) {
        return this.presign(TT)
      }
      async presign(TT) {
        const wT = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(TT),
          signal: this.signal(6e4)
        });
        if (!wT.ok) throw new rT.d(`Segment presign failed with ${wT.status}`, wT.status);
        return await wT.json()
      }
      async put(TT, wT, NT, yT) {
        const rT = await this.sendThroughRelay({
          method: "PUT",
          url: TT,
          ifNoneMatch: yT
        }, wT, NT);
        if (null !== rT) return void hT(rT, yT);
        const xT = {
            method: "PUT",
            headers: {
              "Content-Type": NT,
              ...yT ? {
                "If-None-Match": "*"
              } : {}
            },
            body: wT,
            signal: this.signal(YT(wT.byteLength))
          },
          GT = wT.byteLength <= dT.e ? await dT.i.fetch(TT, xT, wT.byteLength, NT) : await fetch(TT, xT);
        hT(GT.status, yT, await mT(GT))
      }
      async post(TT, wT, NT) {
        const yT = await this.sendThroughRelay({
          method: "POST",
          url: TT.url,
          fields: TT.fields
        }, wT, NT);
        if (null !== yT) return void VT(yT);
        const {
          form: rT,
          byteLength: xT
        } = GT(TT, wT, NT), oT = {
          method: "POST",
          body: rT,
          signal: this.signal(YT(xT))
        }, hT = xT <= dT.e ? await dT.i.fetch(TT.url, oT, xT, NT) : await fetch(TT.url, oT);
        VT(hT.status, await mT(hT))
      }
      async sendThroughRelay(TT, wT, NT) {
        return null === this.relay ? null : await this.relay.send(TT, wT, NT, this.signal(YT(wT.byteLength)), this.deadline)
      }
      signal(TT) {
        const wT = (0, yT.t)(TT);
        return void 0 === this.deadline ? wT : (0, yT.j)([this.deadline, wT])
      }
    }
    class BT {
      async requestPutUrl(TT) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(TT) {
        return {
          targets: Array.from({
            length: TT.parts.count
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
  40809: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT
    });
    var dT = NT(39531),
      yT = NT.n(dT);

    function rT() {
      return yT()('(()=>{var TT={7:(TT,wT,NT)=>{function dT(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function yT(TT){return TT instanceof Uint8Array&&(!dT()||!Buffer.isBuffer(TT))}function rT(TT){return TT instanceof ArrayBuffer}function xT(TT){return!!dT()&&Buffer.isBuffer(TT)}var YT=NT(12).d,GT=NT(18).c,oT="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";wT.d=function(TT){if(!yT(TT)&&!rT(TT)&&!xT(TT))throw new TypeError(oT);var wT=!1,NT=!1;yT(TT)?wT=!0:rT(TT)&&(NT=!0,TT=new Uint8Array(TT));var dT,YT,VT,hT=new GT(TT),mT=hT.maxCompressedLength();if(wT?(dT=new Uint8Array(mT),VT=hT.compressToBuffer(dT)):NT?(dT=new ArrayBuffer(mT),YT=new Uint8Array(dT),VT=hT.compressToBuffer(YT)):(dT=Buffer.alloc(mT),VT=hT.compressToBuffer(dT)),!dT.slice){var WT=new Uint8Array(Array.prototype.slice.call(dT,0,VT));if(wT)return WT;if(NT)return WT.buffer;throw new Error("Not implemented")}return dT.slice(0,VT)}},18:(TT,wT)=>{var NT=new Array(15);function dT(TT,wT){return 506832829*TT>>>wT}function yT(TT,wT){return TT[wT]+(TT[wT+1]<<8)+(TT[wT+2]<<16)+(TT[wT+3]<<24)}function rT(TT,wT,NT){return TT[wT]===TT[NT]&&TT[wT+1]===TT[NT+1]&&TT[wT+2]===TT[NT+2]&&TT[wT+3]===TT[NT+3]}function xT(TT,wT,NT,dT,yT){return NT<=60?(dT[yT]=NT-1<<2,yT+=1):NT<256?(dT[yT]=240,dT[yT+1]=NT-1,yT+=2):(dT[yT]=244,dT[yT+1]=NT-1&255,dT[yT+2]=NT-1>>>8,yT+=3),function(TT,wT,NT,dT,yT){var rT;for(rT=0;rT<yT;rT++)NT[dT+rT]=TT[wT+rT]}(TT,wT,dT,yT,NT),yT+NT}function YT(TT,wT,NT,dT){return dT<12&&NT<2048?(TT[wT]=1+(dT-4<<2)+(NT>>>8<<5),TT[wT+1]=255&NT,wT+2):(TT[wT]=2+(dT-1<<2),TT[wT+1]=255&NT,TT[wT+2]=NT>>>8,wT+3)}function GT(TT,wT,NT,dT){for(;dT>=68;)wT=YT(TT,wT,NT,64),dT-=64;return dT>64&&(wT=YT(TT,wT,NT,60),dT-=60),YT(TT,wT,NT,dT)}function oT(TT,wT,YT,oT,VT){for(var hT=1;1<<hT<=YT&&hT<=14;)hT+=1;var mT=32-(hT-=1);"undefined"===typeof NT[hT]&&(NT[hT]=new Uint16Array(1<<hT));var WT,BT=NT[hT];for(WT=0;WT<BT.length;WT++)BT[WT]=0;var FT,RT,ST,AT,DT,MT,uT,fT,kT,XT,UT=wT+YT,lT=wT,bT=wT,gT=!0;if(YT>=15)for(FT=UT-15,ST=dT(yT(TT,wT+=1),mT);gT;){MT=32,AT=wT;do{if(RT=ST,uT=MT>>>5,MT+=1,AT=(wT=AT)+uT,wT>FT){gT=!1;break}ST=dT(yT(TT,AT),mT),DT=lT+BT[RT],BT[RT]=wT-lT}while(!rT(TT,wT,DT));if(!gT)break;VT=xT(TT,bT,wT-bT,oT,VT);do{for(fT=wT,kT=4;wT+kT<UT&&TT[wT+kT]===TT[DT+kT];)kT+=1;if(wT+=kT,VT=GT(oT,VT,fT-DT,kT),bT=wT,wT>=FT){gT=!1;break}BT[dT(yT(TT,wT-1),mT)]=wT-1-lT,DT=lT+BT[XT=dT(yT(TT,wT),mT)],BT[XT]=wT-lT}while(rT(TT,wT,DT));if(!gT)break;ST=dT(yT(TT,wT+=1),mT)}return bT<UT&&(VT=xT(TT,bT,UT-bT,oT,VT)),VT}function VT(TT){this.array=TT}VT.prototype.maxCompressedLength=function(){var TT=this.array.length;return 32+TT+Math.floor(TT/6)},VT.prototype.compressToBuffer=function(TT){var wT,NT=this.array,dT=NT.length,yT=0,rT=0;for(rT=function(TT,wT,NT){do{wT[NT]=127&TT,(TT>>>=7)>0&&(wT[NT]+=128),NT+=1}while(TT>0);return NT}(dT,TT,rT);yT<dT;)rT=oT(NT,yT,wT=Math.min(dT-yT,65536),TT,rT),yT+=wT;return rT},wT.c=VT},12:(TT,wT)=>{var NT=[0,255,65535,16777215,4294967295];function dT(TT,wT,NT,dT,yT){var rT;for(rT=0;rT<yT;rT++)NT[dT+rT]=TT[wT+rT]}function yT(TT,wT,NT,dT){var yT;for(yT=0;yT<dT;yT++)TT[wT+yT]=TT[wT-NT+yT]}function rT(TT){this.array=TT,this.pos=0}rT.prototype.readUncompressedLength=function(){for(var TT,wT,NT=0,dT=0;dT<32&&this.pos<this.array.length;){if(TT=this.array[this.pos],this.pos+=1,(wT=127&TT)<<dT>>>dT!==wT)return-1;if(NT|=wT<<dT,TT<128)return NT;dT+=7}return-1},rT.prototype.uncompressToBuffer=function(TT){for(var wT,rT,xT,YT,GT=this.array,oT=GT.length,VT=this.pos,hT=0;VT<GT.length;)if(wT=GT[VT],VT+=1,0===(3&wT)){if((rT=1+(wT>>>2))>60){if(VT+3>=oT)return!1;xT=rT-60,rT=1+((rT=GT[VT]+(GT[VT+1]<<8)+(GT[VT+2]<<16)+(GT[VT+3]<<24))&NT[xT]),VT+=xT}if(VT+rT>oT)return!1;dT(GT,VT,TT,hT,rT),VT+=rT,hT+=rT}else{switch(3&wT){case 1:rT=4+(wT>>>2&7),YT=GT[VT]+(wT>>>5<<8),VT+=1;break;case 2:if(VT+1>=oT)return!1;rT=1+(wT>>>2),YT=GT[VT]+(GT[VT+1]<<8),VT+=2;break;case 3:if(VT+3>=oT)return!1;rT=1+(wT>>>2),YT=GT[VT]+(GT[VT+1]<<8)+(GT[VT+2]<<16)+(GT[VT+3]<<24),VT+=4}if(0===YT||YT>hT)return!1;yT(TT,hT,YT,rT),hT+=rT}return!0},wT.d=rT}},wT={};var NT=function NT(dT){var yT=wT[dT];if(void 0!==yT)return yT.exports;var rT=wT[dT]={exports:{}};return TT[dT](rT,rT.exports,NT),rT.exports}(7);function dT(TT){const wT=(new TextEncoder).encode(TT);return{bytes:(0,NT.d)(wT),inflatedBytes:wT.byteLength}}const yT=self;self.onmessage=TT=>{const{id:wT,text:NT}=TT.data,rT={id:wT,...dT(NT)};yT.postMessage(rT,[rT.bytes.buffer])}})();', "Worker", void 0, NT.p + "replayDomChunk.worker.5a2a3946.worker.js")
    }
    class xT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = TT, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(TT) {
        return new Promise(((wT, NT) => {
          var dT;
          const yT = null !== (dT = this.worker) && void 0 !== dT ? dT : this.start();
          if (null === yT) return void NT(this.failure);
          const rT = this.nextId++;
          this.waiting.set(rT, {
            resolve: wT,
            reject: NT
          });
          const xT = {
            id: rT,
            text: TT
          };
          yT.postMessage(xT), this.watchdog ??= this.startWatchdog()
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
          this.worker = new rT
        } catch (TT) {
          return this.broke(`didn't start: ${String(TT)}`), null
        }
        return this.worker.onmessage = TT => {
          const {
            id: wT,
            bytes: NT,
            inflatedBytes: dT
          } = TT.data, yT = this.waiting.get(wT);
          this.waiting.delete(wT), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === yT || void 0 === yT || yT.resolve({
            bytes: NT,
            inflatedBytes: dT
          })
        }, this.worker.onerror = TT => {
          this.broke(TT.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const TT = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - TT > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(TT) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${TT}`), this.fail(new Error(`page recording worker failed: ${TT}`))
      }
      fail(TT) {
        var wT;
        this.failure ??= TT, this.stopWatchdog(), null === (wT = this.worker) || void 0 === wT || wT.terminate(), this.worker = null;
        for (const {
            reject: NT
          }
          of this.waiting.values()) NT(TT);
        this.waiting.clear()
      }
    }
  },
  40784: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => yT
    });
    var dT = NT(40792);

    function yT(TT) {
      const wT = (new TextEncoder).encode(TT);
      return {
        bytes: (0, dT.b)(wT),
        inflatedBytes: wT.byteLength
      }
    }
  },
  40817: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT
    });
    const dT = 20;
    let yT = Date.now() - performance.now();

    function rT() {
      const TT = performance.now(),
        wT = Date.now();
      return Math.abs(wT - (TT + yT)) > dT && (yT = wT - TT), TT + yT
    }
  },
  40824: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT
    });
    var dT = NT(40826),
      yT = NT(40833),
      rT = NT(1424);

    function xT() {
      return {
        segmentUploadUrl: `${rT.clientSideServerUrls.indexUrl}${dT.l}`,
        manifestUrl: `${rT.clientSideServerUrls.indexUrl}${dT.g}`,
        timeline: {
          url: `${rT.clientSideServerUrls.indexUrl}${yT.p}`,
          maxEvents: yT.f,
          maxBodyBytes: yT.c
        }
      }
    }
  },
  40841: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT,
      i: () => xT,
      k: () => rT
    });
    var dT = NT(2097);
    const yT = 32768;

    function rT(TT) {
      return (new TextEncoder).encode(TT).byteLength
    }
    const xT = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(TT, wT, NT, yT, rT) {
        if (this.inFlightBytes + NT > 49152) return await fetch(TT, wT);
        this.inFlightBytes += NT, this.countLabel(yT, 1), null === rT || void 0 === rT || rT(!0);
        const xT = () => {
          this.inFlightBytes -= NT, this.countLabel(yT, -1)
        };
        let YT;
        try {
          YT = await fetch(TT, {
            ...wT,
            keepalive: !0
          })
        } catch (oT) {
          var GT;
          if (xT(), null !== (GT = wT.signal) && void 0 !== GT && GT.aborted || (0, dT.e)()) throw oT;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", oT), null === rT || void 0 === rT || rT(!1), await fetch(TT, wT)
        }
        return xT(), YT
      }
      isInFlight(TT) {
        var wT;
        return (null !== (wT = this.inFlightLabels.get(TT)) && void 0 !== wT ? wT : 0) > 0
      }
      sendBeacon(TT, wT) {
        const NT = rT(wT);
        return !(this.inFlightBytes + NT > 57344) && this.beaconSent(navigator.sendBeacon(TT, new Blob([wT], {
          type: "text/plain"
        })), NT)
      }
      sendUploadBeacon(TT, wT, NT) {
        return !(this.inFlightBytes + NT > 40960) && this.beaconSent(navigator.sendBeacon(TT, wT), NT)
      }
      countLabel(TT, wT) {
        var NT;
        void 0 !== TT && this.inFlightLabels.set(TT, (null !== (NT = this.inFlightLabels.get(TT)) && void 0 !== NT ? NT : 0) + wT)
      }
      beaconSent(TT, wT) {
        return TT && (this.inFlightBytes += wT, setTimeout((() => {
          this.inFlightBytes -= wT
        }), 1e4)), TT
      }
    }
  },
  40843: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT
    });
    var dT = NT(40841),
      yT = NT(1444);
    const rT = 6e4;
    async function xT(TT, wT) {
      const NT = JSON.stringify(wT);
      try {
        const wT = await dT.i.fetch(TT, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: NT,
          signal: (0, yT.t)(rT)
        }, (0, dT.k)(NT));
        return await async function(TT) {
          if (!TT.ok) return 413 === TT.status ? "refused" : "retryLater";
          const wT = await TT.json();
          return "rejected" in wT ? (console.warn(`Session replay manifest refused: ${wT.reason}`), wT.retryable ? "retryLater" : "refused") : "uploaded"
        }(wT)
      } catch (xT) {
        return console.warn("Session replay manifest upload failed.", xT), "retryLater"
      }
    }
  },
  40852: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      e: () => GT
    });
    var dT = NT(40841);
    const yT = 16384,
      rT = 100,
      xT = (0, dT.k)(',"domSegments":[]');

    function YT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yT;
      const {
        domSegments: YT,
        ...GT
      } = TT.manifest, oT = () => ({
        ...TT,
        manifest: {
          ...GT,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), VT = (0, dT.k)(JSON.stringify(oT())), hT = [];
      let mT = {
          request: oT(),
          items: []
        },
        WT = VT;
      const BT = (TT, wT) => {
          var NT;
          return "domSegments" === wT ? null !== (NT = TT.manifest.domSegments) && void 0 !== NT ? NT : [] : "creatorGrants" === wT ? TT.creatorGrants : TT.manifest[wT]
        },
        FT = (TT, wT, NT) => NT + (TT.length > 0 ? 1 : "domSegments" === wT.list ? xT : 0);
      for (const yT of wT) {
        const TT = (0, dT.k)(JSON.stringify(yT.value));
        let wT = BT(mT.request, yT.list);
        mT.items.length > 0 && (WT + FT(wT, yT, TT) > NT || wT.length >= rT) && (hT.push(mT), mT = {
          request: oT(),
          items: []
        }, WT = VT, wT = BT(mT.request, yT.list)), WT += FT(wT, yT, TT), "domSegments" === yT.list && (mT.request.manifest.domSegments = wT), wT.push(yT.value), mT.items.push(yT)
      }
      return hT.push(mT), hT
    }

    function GT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yT;
      return YT(TT, function(TT) {
        var wT;
        return [...TT.creatorGrants.map((TT => ({
          list: "creatorGrants",
          value: TT
        }))), ...TT.manifest.games.map((TT => ({
          list: "games",
          value: TT
        }))), ...TT.manifest.videoSegments.map((TT => ({
          list: "videoSegments",
          value: TT
        }))), ...TT.manifest.telemetrySegments.map((TT => ({
          list: "telemetrySegments",
          value: TT
        }))), ...(null !== (wT = TT.manifest.domSegments) && void 0 !== wT ? wT : []).map((TT => ({
          list: "domSegments",
          value: TT
        })))]
      }(TT), wT).map((TT => {
        let {
          request: wT
        } = TT;
        return wT
      }))
    }
  },
  40864: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT
    });
    class dT extends Error {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(TT), this.status = wT, this.storageCode = NT
      }
    }
  },
  40833: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => yT,
      f: () => rT,
      h: () => xT,
      l: () => YT,
      p: () => dT
    });
    const dT = "/index/replay/timeline",
      yT = 102400,
      rT = 100,
      xT = 64,
      YT = 32768
  },
  40826: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      d: () => GT,
      g: () => yT,
      i: () => rT,
      l: () => dT,
      p: () => xT
    });
    const dT = "/index/replay/segment-upload-url",
      yT = "/index/replay/manifest";
    const rT = 65536;

    function xT(TT) {
      return {
        count: Math.ceil(TT.segmentDurationMs / TT.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * TT.bitrate / 8 * (TT.partDurationMs / 1e3)) + 32768
      }
    }
    const YT = 24576,
      GT = (Math.ceil(YT / 3), 432e5)
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);