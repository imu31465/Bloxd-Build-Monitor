export const id = 295;
export const ids = [295];
export const modules = {
  42330: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF
    });
    var HF = pF(5883);
    const oF = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];

    function vF(FF) {
      return new Promise(((jF, pF) => {
        FF.onsuccess = () => {
          jF(FF.result)
        }, FF.onerror = () => {
          pF(FF.error)
        }
      }))
    }

    function WF(FF) {
      return new Promise(((jF, pF) => {
        FF.oncomplete = () => {
          jF()
        }, FF.onerror = () => {
          pF(FF.error)
        }, FF.onabort = () => {
          var jF;
          pF(null !== (jF = FF.error) && void 0 !== jF ? jF : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function tF(FF) {
      return IDBKeyRange.bound([FF], [FF, []])
    }

    function KF(FF, jF) {
      return IDBKeyRange.bound([FF, jF], [FF, jF, []])
    }
    class zF {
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
        this.write(["recordings"], (jF => {
          jF.objectStore("recordings").put(FF)
        }))
      }
      putVideoSequence(FF, jF, pF) {
        this.write(["recordings", "videoSequences"], (HF => {
          HF.objectStore("recordings").put(FF), HF.objectStore("videoSequences").put({
            recordingId: FF.recordingId,
            segmentId: jF,
            sequence: pF
          })
        }))
      }
      appendVideo(FF, jF) {
        this.write(["videoHeaders", "videoChunks"], (pF => {
          pF.objectStore("videoHeaders").put(FF);
          const HF = pF.objectStore("videoChunks");
          for (const FF of jF) HF.put(FF)
        }))
      }
      putVideoProgress(FF, jF) {
        this.write(["videoProgress", "videoChunks"], (pF => {
          if (pF.objectStore("videoProgress").put(FF), jF > 0) {
            const {
              recordingId: HF,
              segmentId: oF
            } = FF;
            pF.objectStore("videoChunks").delete(IDBKeyRange.bound([HF, oF, 0], [HF, oF, jF], !1, !0))
          }
        }))
      }
      removeVideoChunks(FF, jF) {
        this.write(["videoChunks"], (pF => {
          pF.objectStore("videoChunks").delete(KF(FF, jF))
        }))
      }
      removeVideo(FF, jF) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (pF => {
          pF.objectStore("videoHeaders").delete([FF, jF]), pF.objectStore("videoChunks").delete(KF(FF, jF)), pF.objectStore("videoSequences").delete([FF, jF]), pF.objectStore("videoProgress").delete([FF, jF])
        }))
      }
      putTelemetry(FF) {
        this.write(["telemetry"], (jF => {
          jF.objectStore("telemetry").put(FF)
        }))
      }
      removeTelemetry(FF, jF) {
        this.write(["telemetry"], (pF => {
          pF.objectStore("telemetry").delete([FF, jF])
        }))
      }
      putDom(FF) {
        this.write(["dom"], (jF => {
          jF.objectStore("dom").put(FF)
        }))
      }
      queueDom(FF, jF, pF) {
        this.write(["recordings", "dom", "domTail"], (HF => {
          HF.objectStore("recordings").put(FF), HF.objectStore("dom").put(jF), HF.objectStore("domTail").delete(KF(jF.recordingId, pF))
        }), (HF => {
          console.warn(`Session replay couldn't journal page recording chunk ${jF.sequence}; a closing tab may lose it.`, HF), this.write(["recordings", "domTail"], (HF => {
            HF.objectStore("recordings").put(FF), HF.objectStore("domTail").delete(KF(jF.recordingId, pF))
          }))
        }))
      }
      putDomTail(FF) {
        this.tailRecordings.add(FF.recordingId), this.write(["domTail"], (jF => {
          jF.objectStore("domTail").put(FF)
        }))
      }
      removeDomTail(FF, jF) {
        this.write(["domTail"], (pF => {
          pF.objectStore("domTail").delete(KF(FF, jF))
        }))
      }
      removeDom(FF, jF) {
        this.write(["dom"], (pF => {
          pF.objectStore("dom").delete([FF, jF])
        }))
      }
      async listRecordings() {
        const FF = await this.open();
        return await vF(FF.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(FF) {
        const jF = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
          pF = tF(FF.recordingId),
          HF = FF => vF(jF.objectStore(FF).getAll(pF)),
          [oF, WF, KF, zF, CF, qF, gF] = await Promise.all([HF("videoHeaders"), HF("videoChunks"), HF("videoSequences"), HF("videoProgress"), HF("telemetry"), HF("dom"), HF("domTail")]);
        return {
          recording: FF,
          telemetry: CF,
          dom: qF,
          domTails: gF,
          video: oF.map((FF => {
            var jF, pF, HF;
            return {
              header: FF,
              sequence: null !== (jF = null === (pF = KF.find((jF => jF.segmentId === FF.segmentId))) || void 0 === pF ? void 0 : pF.sequence) && void 0 !== jF ? jF : null,
              progress: null !== (HF = zF.find((jF => jF.segmentId === FF.segmentId))) && void 0 !== HF ? HF : null,
              chunks: WF.filter((jF => jF.segmentId === FF.segmentId))
            }
          }))
        }
      }
      async deleteRecording(FF) {
        const jF = (await this.open()).transaction([...oF], "readwrite");
        jF.objectStore("recordings").delete(FF);
        for (const pF of oF.slice(1)) jF.objectStore(pF).delete(tF(FF));
        await WF(jF)
      }
      async forgetSent(FF, jF) {
        const pF = (await this.open()).transaction([...oF], "readwrite"),
          {
            recordingId: HF
          } = FF;
        pF.objectStore("recordings").put(FF);
        for (const oF of jF.videoSegmentIds) pF.objectStore("videoHeaders").delete([HF, oF]), pF.objectStore("videoChunks").delete(KF(HF, oF)), pF.objectStore("videoSequences").delete([HF, oF]), pF.objectStore("videoProgress").delete([HF, oF]);
        for (const oF of jF.telemetrySequences) pF.objectStore("telemetry").delete([HF, oF]);
        for (const oF of jF.domSequences) pF.objectStore("dom").delete([HF, oF]);
        for (const oF of jF.domTailChunks) pF.objectStore("domTail").delete(KF(HF, oF));
        await WF(pF)
      }
      write(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF => {
          this.fail(FF)
        };
        if (this.failed) return;
        const HF = HF => {
          try {
            var oF;
            const vF = HF.transaction(FF, "readwrite");
            jF(vF), null === (oF = vF.commit) || void 0 === oF || oF.call(vF), WF(vF).catch(pF)
          } catch (vF) {
            pF(vF)
          }
        };
        null === this.db ? this.open().then(HF, (FF => {
          this.fail(FF)
        })) : HF(this.db)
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
          const jF = this.db.transaction(["domTail"], "readwrite");
          for (const FF of this.tailRecordings) jF.objectStore("domTail").delete(tF(FF));
          WF(jF).catch(FF)
        } catch (jF) {
          FF(jF)
        }
      }
      open() {
        return this.opening ??= new Promise(((FF, jF) => {
          const pF = indexedDB.open(HF.k, 4);
          pF.onupgradeneeded = FF => {
            const jF = pF.result;
            FF.oldVersion < 1 && (jF.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), jF.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), jF.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), jF.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), jF.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), FF.oldVersion < 2 && jF.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), FF.oldVersion < 3 && jF.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), jF.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            })
          };
          let oF = !1;
          pF.onblocked = () => {
            oF = !0, jF(new Error("An older tab holds the upload journal at an earlier version"))
          }, pF.onsuccess = () => {
            oF ? pF.result.close() : (this.db = pF.result, this.db.onversionchange = () => {
              var FF;
              this.dropTails(), null === (FF = this.db) || void 0 === FF || FF.close(), this.db = null, this.opening = null
            }, FF(pF.result))
          }, pF.onerror = () => {
            jF(pF.error)
          }
        })), this.opening
      }
    }
  },
  42308: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => KF,
      h: () => vF,
      l: () => tF
    });
    var HF = pF(42286);
    const oF = new TextEncoder;

    function vF(FF, jF) {
      return new Blob([oF.encode(`${JSON.stringify(FF)}\n`), jF], {
        type: "text/plain"
      })
    }
    class WF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = FF, this.relay = jF, this.nowMs = pF, this.refused = !1, this.skipUntilMs = 0
      }
      async send(FF, jF, pF, oF, WF) {
        if (this.goesDirect(jF, pF)) return null;
        const tF = vF({
            token: this.token,
            contentType: pF,
            target: FF
          }, jF),
          KF = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: tF,
            signal: oF
          };
        let zF;
        try {
          const FF = jF.byteLength <= HF.b ? await HF.f.fetch(this.relay.url, KF, tF.size, pF) : await fetch(this.relay.url, KF);
          if (!FF.ok) throw new Error(`HTTP ${FF.status}`);
          if (zF = await FF.json(), "refused" !== zF.outcome && ("forwarded" !== zF.outcome || !Number.isInteger(zF.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(zF)}`)
        } catch (CF) {
          if (!0 === (null === WF || void 0 === WF ? void 0 : WF.aborted)) throw CF;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", CF), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === zF.outcome ? (console.info(`Session replay's part joiner refused to relay (${zF.reason}); uploading straight to storage.`), this.refused = !0, null) : zF.status
      }
      beacon(FF, jF, pF, HF) {
        if (this.goesDirect(jF, pF)) return null;
        const oF = vF({
          token: this.token,
          contentType: pF,
          target: FF
        }, jF);
        return HF.sendUploadBeacon(this.relay.url, oF, oF.size)
      }
      goesDirect(FF, jF) {
        return this.refused || this.nowMs() < this.skipUntilMs || FF.byteLength > this.relay.maxBytes || "video/mp4" === jF
      }
    }

    function tF(FF) {
      return void 0 === (null === FF || void 0 === FF ? void 0 : FF.relay) ? null : new WF(FF.token, FF.relay)
    }
    class KF {
      constructor() {
        this.relays = new Map
      }
      for (FF) {
        let jF = this.relays.get(FF.recordingId);
        return void 0 === jF && (jF = tF(FF.partJoiner), this.relays.set(FF.recordingId, jF)), jF
      }
    }
  },
  42314: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => lF,
      i: () => iF,
      l: () => KF
    });
    var HF = pF(42286),
      oF = pF(1335),
      vF = pF(42310);
    const WF = 1024;

    function tF(FF) {
      return 6e4 + Math.ceil(FF / 16384 * 1e3)
    }

    function KF(FF, jF, pF) {
      const oF = new FormData;
      let vF = jF.byteLength + WF;
      for (const [WF, tF] of Object.entries(FF.fields)) oF.append(WF, tF), vF += (0, HF.g)(WF) + (0, HF.g)(tF);
      return oF.append("file", new Blob([jF], {
        type: pF
      })), {
        form: oF,
        byteLength: vF
      }
    }

    function zF(FF, jF, pF) {
      return new vF.e(`Segment ${FF} failed with ${jF}${null===pF?"":` (${pF})`}`, jF, pF)
    }

    function CF(FF) {
      if (FF < 200 || FF > 299) throw zF("POST", FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function qF(FF, jF) {
      if ((FF < 200 || FF > 299) && (!jF || 412 !== FF)) throw zF("PUT", FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function gF(FF) {
      var jF, pF;
      if (FF.ok) return null;
      let HF;
      try {
        HF = await FF.text()
      } catch (oF) {
        return console.warn("Session replay couldn't read storage's error answer", oF), null
      }
      return null !== (jF = null === (pF = /<Code>([^<]+)<\/Code>/.exec(HF)) || void 0 === pF ? void 0 : pF[1]) && void 0 !== jF ? jF : null
    }
    class iF {
      constructor(FF) {
        var jF;
        let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = FF, this.deadline = void 0, this.relay = void 0, this.deadline = pF.deadline, this.relay = null !== (jF = pF.relay) && void 0 !== jF ? jF : null
      }
      requestPutUrl(FF) {
        return this.presign(FF)
      }
      requestPostTargets(FF) {
        return this.presign(FF)
      }
      async presign(FF) {
        const jF = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(FF),
          signal: this.signal(6e4)
        });
        if (!jF.ok) throw new vF.e(`Segment presign failed with ${jF.status}`, jF.status);
        return await jF.json()
      }
      async put(FF, jF, pF, oF) {
        const vF = await this.sendThroughRelay({
          method: "PUT",
          url: FF,
          ifNoneMatch: oF
        }, jF, pF);
        if (null !== vF) return void qF(vF, oF);
        const WF = {
            method: "PUT",
            headers: {
              "Content-Type": pF,
              ...oF ? {
                "If-None-Match": "*"
              } : {}
            },
            body: jF,
            signal: this.signal(tF(jF.byteLength))
          },
          KF = jF.byteLength <= HF.b ? await HF.f.fetch(FF, WF, jF.byteLength, pF) : await fetch(FF, WF);
        qF(KF.status, oF, await gF(KF))
      }
      async post(FF, jF, pF) {
        const oF = await this.sendThroughRelay({
          method: "POST",
          url: FF.url,
          fields: FF.fields
        }, jF, pF);
        if (null !== oF) return void CF(oF);
        const {
          form: vF,
          byteLength: WF
        } = KF(FF, jF, pF), zF = {
          method: "POST",
          body: vF,
          signal: this.signal(tF(WF))
        }, qF = WF <= HF.b ? await HF.f.fetch(FF.url, zF, WF, pF) : await fetch(FF.url, zF);
        CF(qF.status, await gF(qF))
      }
      async sendThroughRelay(FF, jF, pF) {
        return null === this.relay ? null : await this.relay.send(FF, jF, pF, this.signal(tF(jF.byteLength)), this.deadline)
      }
      signal(FF) {
        const jF = (0, oF.y)(FF);
        return void 0 === this.deadline ? jF : (0, oF.q)([this.deadline, jF])
      }
    }
    class lF {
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
  42262: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF
    });
    var HF = pF(38235),
      oF = pF.n(HF);

    function vF() {
      return oF()('(()=>{var FF={11:(FF,jF,pF)=>{function HF(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function oF(FF){return FF instanceof Uint8Array&&(!HF()||!Buffer.isBuffer(FF))}function vF(FF){return FF instanceof ArrayBuffer}function WF(FF){return!!HF()&&Buffer.isBuffer(FF)}var tF=pF(19).c,KF=pF(21).b,zF="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";jF.c=function(FF){if(!oF(FF)&&!vF(FF)&&!WF(FF))throw new TypeError(zF);var jF=!1,pF=!1;oF(FF)?jF=!0:vF(FF)&&(pF=!0,FF=new Uint8Array(FF));var HF,tF,CF,qF=new KF(FF),gF=qF.maxCompressedLength();if(jF?(HF=new Uint8Array(gF),CF=qF.compressToBuffer(HF)):pF?(HF=new ArrayBuffer(gF),tF=new Uint8Array(HF),CF=qF.compressToBuffer(tF)):(HF=Buffer.alloc(gF),CF=qF.compressToBuffer(HF)),!HF.slice){var iF=new Uint8Array(Array.prototype.slice.call(HF,0,CF));if(jF)return iF;if(pF)return iF.buffer;throw new Error("Not implemented")}return HF.slice(0,CF)}},21:(FF,jF)=>{var pF=new Array(15);function HF(FF,jF){return 506832829*FF>>>jF}function oF(FF,jF){return FF[jF]+(FF[jF+1]<<8)+(FF[jF+2]<<16)+(FF[jF+3]<<24)}function vF(FF,jF,pF){return FF[jF]===FF[pF]&&FF[jF+1]===FF[pF+1]&&FF[jF+2]===FF[pF+2]&&FF[jF+3]===FF[pF+3]}function WF(FF,jF,pF,HF,oF){return pF<=60?(HF[oF]=pF-1<<2,oF+=1):pF<256?(HF[oF]=240,HF[oF+1]=pF-1,oF+=2):(HF[oF]=244,HF[oF+1]=pF-1&255,HF[oF+2]=pF-1>>>8,oF+=3),function(FF,jF,pF,HF,oF){var vF;for(vF=0;vF<oF;vF++)pF[HF+vF]=FF[jF+vF]}(FF,jF,HF,oF,pF),oF+pF}function tF(FF,jF,pF,HF){return HF<12&&pF<2048?(FF[jF]=1+(HF-4<<2)+(pF>>>8<<5),FF[jF+1]=255&pF,jF+2):(FF[jF]=2+(HF-1<<2),FF[jF+1]=255&pF,FF[jF+2]=pF>>>8,jF+3)}function KF(FF,jF,pF,HF){for(;HF>=68;)jF=tF(FF,jF,pF,64),HF-=64;return HF>64&&(jF=tF(FF,jF,pF,60),HF-=60),tF(FF,jF,pF,HF)}function zF(FF,jF,tF,zF,CF){for(var qF=1;1<<qF<=tF&&qF<=14;)qF+=1;var gF=32-(qF-=1);"undefined"===typeof pF[qF]&&(pF[qF]=new Uint16Array(1<<qF));var iF,lF=pF[qF];for(iF=0;iF<lF.length;iF++)lF[iF]=0;var sF,ZF,yF,JF,RF,DF,hF,bF,OF,YF,XF=jF+tF,QF=jF,mF=jF,IF=!0;if(tF>=15)for(sF=XF-15,yF=HF(oF(FF,jF+=1),gF);IF;){DF=32,JF=jF;do{if(ZF=yF,hF=DF>>>5,DF+=1,JF=(jF=JF)+hF,jF>sF){IF=!1;break}yF=HF(oF(FF,JF),gF),RF=QF+lF[ZF],lF[ZF]=jF-QF}while(!vF(FF,jF,RF));if(!IF)break;CF=WF(FF,mF,jF-mF,zF,CF);do{for(bF=jF,OF=4;jF+OF<XF&&FF[jF+OF]===FF[RF+OF];)OF+=1;if(jF+=OF,CF=KF(zF,CF,bF-RF,OF),mF=jF,jF>=sF){IF=!1;break}lF[HF(oF(FF,jF-1),gF)]=jF-1-QF,RF=QF+lF[YF=HF(oF(FF,jF),gF)],lF[YF]=jF-QF}while(vF(FF,jF,RF));if(!IF)break;yF=HF(oF(FF,jF+=1),gF)}return mF<XF&&(CF=WF(FF,mF,XF-mF,zF,CF)),CF}function CF(FF){this.array=FF}CF.prototype.maxCompressedLength=function(){var FF=this.array.length;return 32+FF+Math.floor(FF/6)},CF.prototype.compressToBuffer=function(FF){var jF,pF=this.array,HF=pF.length,oF=0,vF=0;for(vF=function(FF,jF,pF){do{jF[pF]=127&FF,(FF>>>=7)>0&&(jF[pF]+=128),pF+=1}while(FF>0);return pF}(HF,FF,vF);oF<HF;)vF=zF(pF,oF,jF=Math.min(HF-oF,65536),FF,vF),oF+=jF;return vF},jF.b=CF},19:(FF,jF)=>{var pF=[0,255,65535,16777215,4294967295];function HF(FF,jF,pF,HF,oF){var vF;for(vF=0;vF<oF;vF++)pF[HF+vF]=FF[jF+vF]}function oF(FF,jF,pF,HF){var oF;for(oF=0;oF<HF;oF++)FF[jF+oF]=FF[jF-pF+oF]}function vF(FF){this.array=FF,this.pos=0}vF.prototype.readUncompressedLength=function(){for(var FF,jF,pF=0,HF=0;HF<32&&this.pos<this.array.length;){if(FF=this.array[this.pos],this.pos+=1,(jF=127&FF)<<HF>>>HF!==jF)return-1;if(pF|=jF<<HF,FF<128)return pF;HF+=7}return-1},vF.prototype.uncompressToBuffer=function(FF){for(var jF,vF,WF,tF,KF=this.array,zF=KF.length,CF=this.pos,qF=0;CF<KF.length;)if(jF=KF[CF],CF+=1,0===(3&jF)){if((vF=1+(jF>>>2))>60){if(CF+3>=zF)return!1;WF=vF-60,vF=1+((vF=KF[CF]+(KF[CF+1]<<8)+(KF[CF+2]<<16)+(KF[CF+3]<<24))&pF[WF]),CF+=WF}if(CF+vF>zF)return!1;HF(KF,CF,FF,qF,vF),CF+=vF,qF+=vF}else{switch(3&jF){case 1:vF=4+(jF>>>2&7),tF=KF[CF]+(jF>>>5<<8),CF+=1;break;case 2:if(CF+1>=zF)return!1;vF=1+(jF>>>2),tF=KF[CF]+(KF[CF+1]<<8),CF+=2;break;case 3:if(CF+3>=zF)return!1;vF=1+(jF>>>2),tF=KF[CF]+(KF[CF+1]<<8)+(KF[CF+2]<<16)+(KF[CF+3]<<24),CF+=4}if(0===tF||tF>qF)return!1;oF(FF,qF,tF,vF),qF+=vF}return!0},jF.c=vF}},jF={};var pF=function pF(HF){var oF=jF[HF];if(void 0!==oF)return oF.exports;var vF=jF[HF]={exports:{}};return FF[HF](vF,vF.exports,pF),vF.exports}(11);function HF(FF){const jF=(new TextEncoder).encode(FF);return{bytes:(0,pF.c)(jF),inflatedBytes:jF.byteLength}}const oF=self;self.onmessage=FF=>{const{id:jF,text:pF}=FF.data,vF={id:jF,...HF(pF)};oF.postMessage(vF,[vF.bytes.buffer])}})();', "Worker", void 0, pF.p + "replayDomChunk.worker.8d2515b0.worker.js")
    }
    class WF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = FF, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(FF) {
        return new Promise(((jF, pF) => {
          var HF;
          const oF = null !== (HF = this.worker) && void 0 !== HF ? HF : this.start();
          if (null === oF) return void pF(this.failure);
          const vF = this.nextId++;
          this.waiting.set(vF, {
            resolve: jF,
            reject: pF
          });
          const WF = {
            id: vF,
            text: FF
          };
          oF.postMessage(WF), this.watchdog ??= this.startWatchdog()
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
          this.worker = new vF
        } catch (FF) {
          return this.broke(`didn't start: ${String(FF)}`), null
        }
        return this.worker.onmessage = FF => {
          const {
            id: jF,
            bytes: pF,
            inflatedBytes: HF
          } = FF.data, oF = this.waiting.get(jF);
          this.waiting.delete(jF), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === oF || void 0 === oF || oF.resolve({
            bytes: pF,
            inflatedBytes: HF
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
        var jF;
        this.failure ??= FF, this.stopWatchdog(), null === (jF = this.worker) || void 0 === jF || jF.terminate(), this.worker = null;
        for (const {
            reject: pF
          }
          of this.waiting.values()) pF(FF);
        this.waiting.clear()
      }
    }
  },
  42238: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF
    });
    var HF = pF(42247);

    function oF(FF) {
      const jF = (new TextEncoder).encode(FF);
      return {
        bytes: (0, HF.d)(jF),
        inflatedBytes: jF.byteLength
      }
    }
  },
  42271: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    const HF = 20;
    let oF = Date.now() - performance.now();

    function vF() {
      const FF = performance.now(),
        jF = Date.now();
      return Math.abs(jF - (FF + oF)) > HF && (oF = jF - FF), FF + oF
    }
  },
  42273: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(42280),
      oF = pF(1324);

    function vF() {
      return {
        segmentUploadUrl: `${oF.clientSideServerUrls.indexUrl}${HF.m}`,
        manifestUrl: `${oF.clientSideServerUrls.indexUrl}${HF.g}`
      }
    }
  },
  42286: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF,
      f: () => vF,
      g: () => oF
    });
    const HF = 32768;

    function oF(FF) {
      return (new TextEncoder).encode(FF).byteLength
    }
    const vF = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(FF, jF, pF, HF) {
        if (this.inFlightBytes + pF > 49152) return await fetch(FF, jF);
        this.inFlightBytes += pF, this.countLabel(HF, 1);
        const oF = () => {
          this.inFlightBytes -= pF, this.countLabel(HF, -1)
        };
        let vF;
        try {
          vF = await fetch(FF, {
            ...jF,
            keepalive: !0
          })
        } catch (tF) {
          var WF;
          if (oF(), null !== (WF = jF.signal) && void 0 !== WF && WF.aborted) throw tF;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", tF), await fetch(FF, jF)
        }
        return oF(), vF
      }
      isInFlight(FF) {
        var jF;
        return (null !== (jF = this.inFlightLabels.get(FF)) && void 0 !== jF ? jF : 0) > 0
      }
      sendBeacon(FF, jF) {
        const pF = oF(jF);
        return !(this.inFlightBytes + pF > 57344) && this.beaconSent(navigator.sendBeacon(FF, new Blob([jF], {
          type: "text/plain"
        })), pF)
      }
      sendUploadBeacon(FF, jF, pF) {
        return !(this.inFlightBytes + pF > 40960) && this.beaconSent(navigator.sendBeacon(FF, jF), pF)
      }
      countLabel(FF, jF) {
        var pF;
        void 0 !== FF && this.inFlightLabels.set(FF, (null !== (pF = this.inFlightLabels.get(FF)) && void 0 !== pF ? pF : 0) + jF)
      }
      beaconSent(FF, jF) {
        return FF && (this.inFlightBytes += jF, setTimeout((() => {
          this.inFlightBytes -= jF
        }), 1e4)), FF
      }
    }
  },
  42295: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF
    });
    var HF = pF(42286),
      oF = pF(1335);
    const vF = 6e4;
    async function WF(FF, jF) {
      const pF = JSON.stringify(jF);
      try {
        const jF = await HF.f.fetch(FF, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: pF,
          signal: (0, oF.y)(vF)
        }, (0, HF.g)(pF));
        return await async function(FF) {
          if (!FF.ok) return 413 === FF.status ? "refused" : "retryLater";
          const jF = await FF.json();
          return "rejected" in jF ? (console.warn(`Session replay manifest refused: ${jF.reason}`), jF.retryable ? "retryLater" : "refused") : "uploaded"
        }(jF)
      } catch (WF) {
        return console.warn("Session replay manifest upload failed.", WF), "retryLater"
      }
    }
  },
  42304: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF,
      f: () => KF
    });
    var HF = pF(42286);
    const oF = 16384,
      vF = 100,
      WF = (0, HF.g)(',"domSegments":[]');

    function tF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oF;
      const {
        domSegments: tF,
        ...KF
      } = FF.manifest, zF = () => ({
        ...FF,
        manifest: {
          ...KF,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), CF = (0, HF.g)(JSON.stringify(zF())), qF = [];
      let gF = {
          request: zF(),
          items: []
        },
        iF = CF;
      const lF = (FF, jF) => {
          var pF;
          return "domSegments" === jF ? null !== (pF = FF.manifest.domSegments) && void 0 !== pF ? pF : [] : "creatorGrants" === jF ? FF.creatorGrants : FF.manifest[jF]
        },
        sF = (FF, jF, pF) => pF + (FF.length > 0 ? 1 : "domSegments" === jF.list ? WF : 0);
      for (const oF of jF) {
        const FF = (0, HF.g)(JSON.stringify(oF.value));
        let jF = lF(gF.request, oF.list);
        gF.items.length > 0 && (iF + sF(jF, oF, FF) > pF || jF.length >= vF) && (qF.push(gF), gF = {
          request: zF(),
          items: []
        }, iF = CF, jF = lF(gF.request, oF.list)), iF += sF(jF, oF, FF), "domSegments" === oF.list && (gF.request.manifest.domSegments = jF), jF.push(oF.value), gF.items.push(oF)
      }
      return qF.push(gF), qF
    }

    function KF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF;
      return tF(FF, function(FF) {
        var jF;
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
        }))), ...(null !== (jF = FF.manifest.domSegments) && void 0 !== jF ? jF : []).map((FF => ({
          list: "domSegments",
          value: FF
        })))]
      }(FF), jF).map((FF => {
        let {
          request: jF
        } = FF;
        return jF
      }))
    }
  },
  42310: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    class HF extends Error {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(FF), this.status = jF, this.storageCode = pF
      }
    }
  },
  42280: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      e: () => KF,
      g: () => oF,
      i: () => vF,
      m: () => HF,
      o: () => WF
    });
    const HF = "/index/replay/segment-upload-url",
      oF = "/index/replay/manifest";
    const vF = 65536;

    function WF(FF) {
      return {
        count: Math.ceil(FF.segmentDurationMs / FF.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * FF.bitrate / 8 * (FF.partDurationMs / 1e3)) + 32768
      }
    }
    const tF = 24576,
      KF = (Math.ceil(tF / 3), 432e5)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);