export const id = 296;
export const ids = [296];
export const modules = {
  42307: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Sr
    });
    var pr = tr(5893);
    const sr = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];

    function Kr(rr) {
      return new Promise(((Lr, tr) => {
        rr.onsuccess = () => {
          Lr(rr.result)
        }, rr.onerror = () => {
          tr(rr.error)
        }
      }))
    }

    function Cr(rr) {
      return new Promise(((Lr, tr) => {
        rr.oncomplete = () => {
          Lr()
        }, rr.onerror = () => {
          tr(rr.error)
        }, rr.onabort = () => {
          var Lr;
          tr(null !== (Lr = rr.error) && void 0 !== Lr ? Lr : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function br(rr) {
      return IDBKeyRange.bound([rr], [rr, []])
    }

    function kr(rr, Lr) {
      return IDBKeyRange.bound([rr, Lr], [rr, Lr, []])
    }
    class Sr {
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
      putRecording(rr) {
        this.write(["recordings"], (Lr => {
          Lr.objectStore("recordings").put(rr)
        }))
      }
      putVideoSequence(rr, Lr, tr) {
        this.write(["recordings", "videoSequences"], (pr => {
          pr.objectStore("recordings").put(rr), pr.objectStore("videoSequences").put({
            recordingId: rr.recordingId,
            segmentId: Lr,
            sequence: tr
          })
        }))
      }
      appendVideo(rr, Lr) {
        this.write(["videoHeaders", "videoChunks"], (tr => {
          tr.objectStore("videoHeaders").put(rr);
          const pr = tr.objectStore("videoChunks");
          for (const rr of Lr) pr.put(rr)
        }))
      }
      putVideoProgress(rr, Lr) {
        this.write(["videoProgress", "videoChunks"], (tr => {
          if (tr.objectStore("videoProgress").put(rr), Lr > 0) {
            const {
              recordingId: pr,
              segmentId: sr
            } = rr;
            tr.objectStore("videoChunks").delete(IDBKeyRange.bound([pr, sr, 0], [pr, sr, Lr], !1, !0))
          }
        }))
      }
      removeVideoChunks(rr, Lr) {
        this.write(["videoChunks"], (tr => {
          tr.objectStore("videoChunks").delete(kr(rr, Lr))
        }))
      }
      removeVideo(rr, Lr) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (tr => {
          tr.objectStore("videoHeaders").delete([rr, Lr]), tr.objectStore("videoChunks").delete(kr(rr, Lr)), tr.objectStore("videoSequences").delete([rr, Lr]), tr.objectStore("videoProgress").delete([rr, Lr])
        }))
      }
      putTelemetry(rr) {
        this.write(["telemetry"], (Lr => {
          Lr.objectStore("telemetry").put(rr)
        }))
      }
      removeTelemetry(rr, Lr) {
        this.write(["telemetry"], (tr => {
          tr.objectStore("telemetry").delete([rr, Lr])
        }))
      }
      putDom(rr) {
        this.write(["dom"], (Lr => {
          Lr.objectStore("dom").put(rr)
        }))
      }
      queueDom(rr, Lr, tr) {
        this.write(["recordings", "dom", "domTail"], (pr => {
          pr.objectStore("recordings").put(rr), pr.objectStore("dom").put(Lr), pr.objectStore("domTail").delete(kr(Lr.recordingId, tr))
        }), (pr => {
          console.warn(`Session replay couldn't journal page recording chunk ${Lr.sequence}; a closing tab may lose it.`, pr), this.write(["recordings", "domTail"], (pr => {
            pr.objectStore("recordings").put(rr), pr.objectStore("domTail").delete(kr(Lr.recordingId, tr))
          }))
        }))
      }
      putDomTail(rr) {
        this.tailRecordings.add(rr.recordingId), this.write(["domTail"], (Lr => {
          Lr.objectStore("domTail").put(rr)
        }))
      }
      removeDomTail(rr, Lr) {
        this.write(["domTail"], (tr => {
          tr.objectStore("domTail").delete(kr(rr, Lr))
        }))
      }
      removeDom(rr, Lr) {
        this.write(["dom"], (tr => {
          tr.objectStore("dom").delete([rr, Lr])
        }))
      }
      async listRecordings() {
        const rr = await this.open();
        return await Kr(rr.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(rr) {
        const Lr = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
          tr = br(rr.recordingId),
          pr = rr => Kr(Lr.objectStore(rr).getAll(tr)),
          [sr, Cr, kr, Sr, Rr, Nr, yr] = await Promise.all([pr("videoHeaders"), pr("videoChunks"), pr("videoSequences"), pr("videoProgress"), pr("telemetry"), pr("dom"), pr("domTail")]);
        return {
          recording: rr,
          telemetry: Rr,
          dom: Nr,
          domTails: yr,
          video: sr.map((rr => {
            var Lr, tr, pr;
            return {
              header: rr,
              sequence: null !== (Lr = null === (tr = kr.find((Lr => Lr.segmentId === rr.segmentId))) || void 0 === tr ? void 0 : tr.sequence) && void 0 !== Lr ? Lr : null,
              progress: null !== (pr = Sr.find((Lr => Lr.segmentId === rr.segmentId))) && void 0 !== pr ? pr : null,
              chunks: Cr.filter((Lr => Lr.segmentId === rr.segmentId))
            }
          }))
        }
      }
      async deleteRecording(rr) {
        const Lr = (await this.open()).transaction([...sr], "readwrite");
        Lr.objectStore("recordings").delete(rr);
        for (const tr of sr.slice(1)) Lr.objectStore(tr).delete(br(rr));
        await Cr(Lr)
      }
      async forgetSent(rr, Lr) {
        const tr = (await this.open()).transaction([...sr], "readwrite"),
          {
            recordingId: pr
          } = rr;
        tr.objectStore("recordings").put(rr);
        for (const sr of Lr.videoSegmentIds) tr.objectStore("videoHeaders").delete([pr, sr]), tr.objectStore("videoChunks").delete(kr(pr, sr)), tr.objectStore("videoSequences").delete([pr, sr]), tr.objectStore("videoProgress").delete([pr, sr]);
        for (const sr of Lr.telemetrySequences) tr.objectStore("telemetry").delete([pr, sr]);
        for (const sr of Lr.domSequences) tr.objectStore("dom").delete([pr, sr]);
        for (const sr of Lr.domTailChunks) tr.objectStore("domTail").delete(kr(pr, sr));
        await Cr(tr)
      }
      write(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rr => {
          this.fail(rr)
        };
        if (this.failed) return;
        const pr = pr => {
          try {
            var sr;
            const Kr = pr.transaction(rr, "readwrite");
            Lr(Kr), null === (sr = Kr.commit) || void 0 === sr || sr.call(Kr), Cr(Kr).catch(tr)
          } catch (Kr) {
            tr(Kr)
          }
        };
        null === this.db ? this.open().then(pr, (rr => {
          this.fail(rr)
        })) : pr(this.db)
      }
      fail(rr) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", rr), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const rr = rr => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", rr)
        };
        try {
          const Lr = this.db.transaction(["domTail"], "readwrite");
          for (const rr of this.tailRecordings) Lr.objectStore("domTail").delete(br(rr));
          Cr(Lr).catch(rr)
        } catch (Lr) {
          rr(Lr)
        }
      }
      open() {
        return this.opening ??= new Promise(((rr, Lr) => {
          const tr = indexedDB.open(pr.l, 4);
          tr.onupgradeneeded = rr => {
            const Lr = tr.result;
            rr.oldVersion < 1 && (Lr.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), Lr.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), Lr.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), Lr.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), Lr.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), rr.oldVersion < 2 && Lr.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), rr.oldVersion < 3 && Lr.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), Lr.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            })
          };
          let sr = !1;
          tr.onblocked = () => {
            sr = !0, Lr(new Error("An older tab holds the upload journal at an earlier version"))
          }, tr.onsuccess = () => {
            sr ? tr.result.close() : (this.db = tr.result, this.db.onversionchange = () => {
              var rr;
              this.dropTails(), null === (rr = this.db) || void 0 === rr || rr.close(), this.db = null, this.opening = null
            }, rr(tr.result))
          }, tr.onerror = () => {
            Lr(tr.error)
          }
        })), this.opening
      }
    }
  },
  42285: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr,
      h: () => Kr,
      l: () => br
    });
    var pr = tr(42271);
    const sr = new TextEncoder;

    function Kr(rr, Lr) {
      return new Blob([sr.encode(`${JSON.stringify(rr)}\n`), Lr], {
        type: "text/plain"
      })
    }
    class Cr {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = rr, this.relay = Lr, this.nowMs = tr, this.refused = !1, this.skipUntilMs = 0
      }
      async send(rr, Lr, tr, sr, Cr) {
        if (this.goesDirect(Lr, tr)) return null;
        const br = Kr({
            token: this.token,
            contentType: tr,
            target: rr
          }, Lr),
          kr = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: br,
            signal: sr
          };
        let Sr;
        try {
          const rr = Lr.byteLength <= pr.e ? await pr.h.fetch(this.relay.url, kr, br.size, tr) : await fetch(this.relay.url, kr);
          if (!rr.ok) throw new Error(`HTTP ${rr.status}`);
          if (Sr = await rr.json(), "refused" !== Sr.outcome && ("forwarded" !== Sr.outcome || !Number.isInteger(Sr.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Sr)}`)
        } catch (Rr) {
          if (!0 === (null === Cr || void 0 === Cr ? void 0 : Cr.aborted)) throw Rr;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Rr), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === Sr.outcome ? (console.info(`Session replay's part joiner refused to relay (${Sr.reason}); uploading straight to storage.`), this.refused = !0, null) : Sr.status
      }
      beacon(rr, Lr, tr, pr) {
        if (this.goesDirect(Lr, tr)) return null;
        const sr = Kr({
          token: this.token,
          contentType: tr,
          target: rr
        }, Lr);
        return pr.sendUploadBeacon(this.relay.url, sr, sr.size)
      }
      goesDirect(rr, Lr) {
        return this.refused || this.nowMs() < this.skipUntilMs || rr.byteLength > this.relay.maxBytes || "video/mp4" === Lr
      }
    }

    function br(rr) {
      return void 0 === (null === rr || void 0 === rr ? void 0 : rr.relay) ? null : new Cr(rr.token, rr.relay)
    }
    class kr {
      constructor() {
        this.relays = new Map
      }
      for (rr) {
        let Lr = this.relays.get(rr.recordingId);
        return void 0 === Lr && (Lr = br(rr.partJoiner), this.relays.set(rr.recordingId, Lr)), Lr
      }
    }
  },
  42297: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Br,
      d: () => qr,
      f: () => kr
    });
    var pr = tr(42271),
      sr = tr(1344),
      Kr = tr(42290);
    const Cr = 1024;

    function br(rr) {
      return 6e4 + Math.ceil(rr / 16384 * 1e3)
    }

    function kr(rr, Lr, tr) {
      const sr = new FormData;
      let Kr = Lr.byteLength + Cr;
      for (const [Cr, br] of Object.entries(rr.fields)) sr.append(Cr, br), Kr += (0, pr.k)(Cr) + (0, pr.k)(br);
      return sr.append("file", new Blob([Lr], {
        type: tr
      })), {
        form: sr,
        byteLength: Kr
      }
    }

    function Sr(rr, Lr, tr) {
      return new Kr.b(`Segment ${rr} failed with ${Lr}${null===tr?"":` (${tr})`}`, Lr, tr)
    }

    function Rr(rr) {
      if (rr < 200 || rr > 299) throw Sr("POST", rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Nr(rr, Lr) {
      if ((rr < 200 || rr > 299) && (!Lr || 412 !== rr)) throw Sr("PUT", rr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function yr(rr) {
      var Lr, tr;
      if (rr.ok) return null;
      let pr;
      try {
        pr = await rr.text()
      } catch (sr) {
        return console.warn("Session replay couldn't read storage's error answer", sr), null
      }
      return null !== (Lr = null === (tr = /<Code>([^<]+)<\/Code>/.exec(pr)) || void 0 === tr ? void 0 : tr[1]) && void 0 !== Lr ? Lr : null
    }
    class qr {
      constructor(rr) {
        var Lr;
        let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = rr, this.deadline = void 0, this.relay = void 0, this.deadline = tr.deadline, this.relay = null !== (Lr = tr.relay) && void 0 !== Lr ? Lr : null
      }
      requestPutUrl(rr) {
        return this.presign(rr)
      }
      requestPostTargets(rr) {
        return this.presign(rr)
      }
      async presign(rr) {
        const Lr = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(rr),
          signal: this.signal(6e4)
        });
        if (!Lr.ok) throw new Kr.b(`Segment presign failed with ${Lr.status}`, Lr.status);
        return await Lr.json()
      }
      async put(rr, Lr, tr, sr) {
        const Kr = await this.sendThroughRelay({
          method: "PUT",
          url: rr,
          ifNoneMatch: sr
        }, Lr, tr);
        if (null !== Kr) return void Nr(Kr, sr);
        const Cr = {
            method: "PUT",
            headers: {
              "Content-Type": tr,
              ...sr ? {
                "If-None-Match": "*"
              } : {}
            },
            body: Lr,
            signal: this.signal(br(Lr.byteLength))
          },
          kr = Lr.byteLength <= pr.e ? await pr.h.fetch(rr, Cr, Lr.byteLength, tr) : await fetch(rr, Cr);
        Nr(kr.status, sr, await yr(kr))
      }
      async post(rr, Lr, tr) {
        const sr = await this.sendThroughRelay({
          method: "POST",
          url: rr.url,
          fields: rr.fields
        }, Lr, tr);
        if (null !== sr) return void Rr(sr);
        const {
          form: Kr,
          byteLength: Cr
        } = kr(rr, Lr, tr), Sr = {
          method: "POST",
          body: Kr,
          signal: this.signal(br(Cr))
        }, Nr = Cr <= pr.e ? await pr.h.fetch(rr.url, Sr, Cr, tr) : await fetch(rr.url, Sr);
        Rr(Nr.status, await yr(Nr))
      }
      async sendThroughRelay(rr, Lr, tr) {
        return null === this.relay ? null : await this.relay.send(rr, Lr, tr, this.signal(br(Lr.byteLength)), this.deadline)
      }
      signal(rr) {
        const Lr = (0, sr.u)(rr);
        return void 0 === this.deadline ? Lr : (0, sr.o)([this.deadline, Lr])
      }
    }
    class Br {
      async requestPutUrl(rr) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(rr) {
        return {
          targets: Array.from({
            length: rr.parts.count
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
  42246: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr
    });
    var pr = tr(38044),
      sr = tr.n(pr);

    function Kr() {
      return sr()('(()=>{var rr={7:(rr,Lr,tr)=>{function pr(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function sr(rr){return rr instanceof Uint8Array&&(!pr()||!Buffer.isBuffer(rr))}function Kr(rr){return rr instanceof ArrayBuffer}function Cr(rr){return!!pr()&&Buffer.isBuffer(rr)}var br=tr(13).c,kr=tr(17).e,Sr="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";Lr.e=function(rr){if(!sr(rr)&&!Kr(rr)&&!Cr(rr))throw new TypeError(Sr);var Lr=!1,tr=!1;sr(rr)?Lr=!0:Kr(rr)&&(tr=!0,rr=new Uint8Array(rr));var pr,br,Rr,Nr=new kr(rr),yr=Nr.maxCompressedLength();if(Lr?(pr=new Uint8Array(yr),Rr=Nr.compressToBuffer(pr)):tr?(pr=new ArrayBuffer(yr),br=new Uint8Array(pr),Rr=Nr.compressToBuffer(br)):(pr=Buffer.alloc(yr),Rr=Nr.compressToBuffer(pr)),!pr.slice){var qr=new Uint8Array(Array.prototype.slice.call(pr,0,Rr));if(Lr)return qr;if(tr)return qr.buffer;throw new Error("Not implemented")}return pr.slice(0,Rr)}},17:(rr,Lr)=>{var tr=new Array(15);function pr(rr,Lr){return 506832829*rr>>>Lr}function sr(rr,Lr){return rr[Lr]+(rr[Lr+1]<<8)+(rr[Lr+2]<<16)+(rr[Lr+3]<<24)}function Kr(rr,Lr,tr){return rr[Lr]===rr[tr]&&rr[Lr+1]===rr[tr+1]&&rr[Lr+2]===rr[tr+2]&&rr[Lr+3]===rr[tr+3]}function Cr(rr,Lr,tr,pr,sr){return tr<=60?(pr[sr]=tr-1<<2,sr+=1):tr<256?(pr[sr]=240,pr[sr+1]=tr-1,sr+=2):(pr[sr]=244,pr[sr+1]=tr-1&255,pr[sr+2]=tr-1>>>8,sr+=3),function(rr,Lr,tr,pr,sr){var Kr;for(Kr=0;Kr<sr;Kr++)tr[pr+Kr]=rr[Lr+Kr]}(rr,Lr,pr,sr,tr),sr+tr}function br(rr,Lr,tr,pr){return pr<12&&tr<2048?(rr[Lr]=1+(pr-4<<2)+(tr>>>8<<5),rr[Lr+1]=255&tr,Lr+2):(rr[Lr]=2+(pr-1<<2),rr[Lr+1]=255&tr,rr[Lr+2]=tr>>>8,Lr+3)}function kr(rr,Lr,tr,pr){for(;pr>=68;)Lr=br(rr,Lr,tr,64),pr-=64;return pr>64&&(Lr=br(rr,Lr,tr,60),pr-=60),br(rr,Lr,tr,pr)}function Sr(rr,Lr,br,Sr,Rr){for(var Nr=1;1<<Nr<=br&&Nr<=14;)Nr+=1;var yr=32-(Nr-=1);"undefined"===typeof tr[Nr]&&(tr[Nr]=new Uint16Array(1<<Nr));var qr,Br=tr[Nr];for(qr=0;qr<Br.length;qr++)Br[qr]=0;var ar,er,Zr,vr,wr,xr,jr,gr,cr,lr,fr=Lr+br,ur=Lr,Hr=Lr,Er=!0;if(br>=15)for(ar=fr-15,Zr=pr(sr(rr,Lr+=1),yr);Er;){xr=32,vr=Lr;do{if(er=Zr,jr=xr>>>5,xr+=1,vr=(Lr=vr)+jr,Lr>ar){Er=!1;break}Zr=pr(sr(rr,vr),yr),wr=ur+Br[er],Br[er]=Lr-ur}while(!Kr(rr,Lr,wr));if(!Er)break;Rr=Cr(rr,Hr,Lr-Hr,Sr,Rr);do{for(gr=Lr,cr=4;Lr+cr<fr&&rr[Lr+cr]===rr[wr+cr];)cr+=1;if(Lr+=cr,Rr=kr(Sr,Rr,gr-wr,cr),Hr=Lr,Lr>=ar){Er=!1;break}Br[pr(sr(rr,Lr-1),yr)]=Lr-1-ur,wr=ur+Br[lr=pr(sr(rr,Lr),yr)],Br[lr]=Lr-ur}while(Kr(rr,Lr,wr));if(!Er)break;Zr=pr(sr(rr,Lr+=1),yr)}return Hr<fr&&(Rr=Cr(rr,Hr,fr-Hr,Sr,Rr)),Rr}function Rr(rr){this.array=rr}Rr.prototype.maxCompressedLength=function(){var rr=this.array.length;return 32+rr+Math.floor(rr/6)},Rr.prototype.compressToBuffer=function(rr){var Lr,tr=this.array,pr=tr.length,sr=0,Kr=0;for(Kr=function(rr,Lr,tr){do{Lr[tr]=127&rr,(rr>>>=7)>0&&(Lr[tr]+=128),tr+=1}while(rr>0);return tr}(pr,rr,Kr);sr<pr;)Kr=Sr(tr,sr,Lr=Math.min(pr-sr,65536),rr,Kr),sr+=Lr;return Kr},Lr.e=Rr},13:(rr,Lr)=>{var tr=[0,255,65535,16777215,4294967295];function pr(rr,Lr,tr,pr,sr){var Kr;for(Kr=0;Kr<sr;Kr++)tr[pr+Kr]=rr[Lr+Kr]}function sr(rr,Lr,tr,pr){var sr;for(sr=0;sr<pr;sr++)rr[Lr+sr]=rr[Lr-tr+sr]}function Kr(rr){this.array=rr,this.pos=0}Kr.prototype.readUncompressedLength=function(){for(var rr,Lr,tr=0,pr=0;pr<32&&this.pos<this.array.length;){if(rr=this.array[this.pos],this.pos+=1,(Lr=127&rr)<<pr>>>pr!==Lr)return-1;if(tr|=Lr<<pr,rr<128)return tr;pr+=7}return-1},Kr.prototype.uncompressToBuffer=function(rr){for(var Lr,Kr,Cr,br,kr=this.array,Sr=kr.length,Rr=this.pos,Nr=0;Rr<kr.length;)if(Lr=kr[Rr],Rr+=1,0===(3&Lr)){if((Kr=1+(Lr>>>2))>60){if(Rr+3>=Sr)return!1;Cr=Kr-60,Kr=1+((Kr=kr[Rr]+(kr[Rr+1]<<8)+(kr[Rr+2]<<16)+(kr[Rr+3]<<24))&tr[Cr]),Rr+=Cr}if(Rr+Kr>Sr)return!1;pr(kr,Rr,rr,Nr,Kr),Rr+=Kr,Nr+=Kr}else{switch(3&Lr){case 1:Kr=4+(Lr>>>2&7),br=kr[Rr]+(Lr>>>5<<8),Rr+=1;break;case 2:if(Rr+1>=Sr)return!1;Kr=1+(Lr>>>2),br=kr[Rr]+(kr[Rr+1]<<8),Rr+=2;break;case 3:if(Rr+3>=Sr)return!1;Kr=1+(Lr>>>2),br=kr[Rr]+(kr[Rr+1]<<8)+(kr[Rr+2]<<16)+(kr[Rr+3]<<24),Rr+=4}if(0===br||br>Nr)return!1;sr(rr,Nr,br,Kr),Nr+=Kr}return!0},Lr.c=Kr}},Lr={};var tr=function tr(pr){var sr=Lr[pr];if(void 0!==sr)return sr.exports;var Kr=Lr[pr]={exports:{}};return rr[pr](Kr,Kr.exports,tr),Kr.exports}(7);function pr(rr){const Lr=(new TextEncoder).encode(rr);return{bytes:(0,tr.e)(Lr),inflatedBytes:Lr.byteLength}}const sr=self;self.onmessage=rr=>{const{id:Lr,text:tr}=rr.data,Kr={id:Lr,...pr(tr)};sr.postMessage(Kr,[Kr.bytes.buffer])}})();', "Worker", void 0, tr.p + "replayDomChunk.worker.ba29e521.worker.js")
    }
    class Cr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = rr, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(rr) {
        return new Promise(((Lr, tr) => {
          var pr;
          const sr = null !== (pr = this.worker) && void 0 !== pr ? pr : this.start();
          if (null === sr) return void tr(this.failure);
          const Kr = this.nextId++;
          this.waiting.set(Kr, {
            resolve: Lr,
            reject: tr
          });
          const Cr = {
            id: Kr,
            text: rr
          };
          sr.postMessage(Cr), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Kr
        } catch (rr) {
          return this.broke(`didn't start: ${String(rr)}`), null
        }
        return this.worker.onmessage = rr => {
          const {
            id: Lr,
            bytes: tr,
            inflatedBytes: pr
          } = rr.data, sr = this.waiting.get(Lr);
          this.waiting.delete(Lr), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === sr || void 0 === sr || sr.resolve({
            bytes: tr,
            inflatedBytes: pr
          })
        }, this.worker.onerror = rr => {
          this.broke(rr.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const rr = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - rr > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(rr) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${rr}`), this.fail(new Error(`page recording worker failed: ${rr}`))
      }
      fail(rr) {
        var Lr;
        this.failure ??= rr, this.stopWatchdog(), null === (Lr = this.worker) || void 0 === Lr || Lr.terminate(), this.worker = null;
        for (const {
            reject: tr
          }
          of this.waiting.values()) tr(rr);
        this.waiting.clear()
      }
    }
  },
  42229: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    var pr = tr(42233);

    function sr(rr) {
      const Lr = (new TextEncoder).encode(rr);
      return {
        bytes: (0, pr.d)(Lr),
        inflatedBytes: Lr.byteLength
      }
    }
  },
  42252: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    const pr = 20;
    let sr = Date.now() - performance.now();

    function Kr() {
      const rr = performance.now(),
        Lr = Date.now();
      return Math.abs(Lr - (rr + sr)) > pr && (sr = Lr - rr), rr + sr
    }
  },
  42261: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr = tr(42268),
      sr = tr(1330);

    function Kr() {
      return {
        segmentUploadUrl: `${sr.clientSideServerUrls.indexUrl}${pr.l}`,
        manifestUrl: `${sr.clientSideServerUrls.indexUrl}${pr.j}`
      }
    }
  },
  42271: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      h: () => Kr,
      k: () => sr
    });
    const pr = 32768;

    function sr(rr) {
      return (new TextEncoder).encode(rr).byteLength
    }
    const Kr = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(rr, Lr, tr, pr) {
        if (this.inFlightBytes + tr > 49152) return await fetch(rr, Lr);
        this.inFlightBytes += tr, this.countLabel(pr, 1);
        const sr = () => {
          this.inFlightBytes -= tr, this.countLabel(pr, -1)
        };
        let Kr;
        try {
          Kr = await fetch(rr, {
            ...Lr,
            keepalive: !0
          })
        } catch (br) {
          var Cr;
          if (sr(), null !== (Cr = Lr.signal) && void 0 !== Cr && Cr.aborted) throw br;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", br), await fetch(rr, Lr)
        }
        return sr(), Kr
      }
      isInFlight(rr) {
        var Lr;
        return (null !== (Lr = this.inFlightLabels.get(rr)) && void 0 !== Lr ? Lr : 0) > 0
      }
      sendBeacon(rr, Lr) {
        const tr = sr(Lr);
        return !(this.inFlightBytes + tr > 57344) && this.beaconSent(navigator.sendBeacon(rr, new Blob([Lr], {
          type: "text/plain"
        })), tr)
      }
      sendUploadBeacon(rr, Lr, tr) {
        return !(this.inFlightBytes + tr > 40960) && this.beaconSent(navigator.sendBeacon(rr, Lr), tr)
      }
      countLabel(rr, Lr) {
        var tr;
        void 0 !== rr && this.inFlightLabels.set(rr, (null !== (tr = this.inFlightLabels.get(rr)) && void 0 !== tr ? tr : 0) + Lr)
      }
      beaconSent(rr, Lr) {
        return rr && (this.inFlightBytes += Lr, setTimeout((() => {
          this.inFlightBytes -= Lr
        }), 1e4)), rr
      }
    }
  },
  42275: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr
    });
    var pr = tr(42271),
      sr = tr(1344);
    const Kr = 6e4;
    async function Cr(rr, Lr) {
      const tr = JSON.stringify(Lr);
      try {
        const Lr = await pr.h.fetch(rr, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: tr,
          signal: (0, sr.u)(Kr)
        }, (0, pr.k)(tr));
        return await async function(rr) {
          if (!rr.ok) return 413 === rr.status ? "refused" : "retryLater";
          const Lr = await rr.json();
          return "rejected" in Lr ? (console.warn(`Session replay manifest refused: ${Lr.reason}`), Lr.retryable ? "retryLater" : "refused") : "uploaded"
        }(Lr)
      } catch (Cr) {
        return console.warn("Session replay manifest upload failed.", Cr), "retryLater"
      }
    }
  },
  42277: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      d: () => kr
    });
    var pr = tr(42271);
    const sr = 16384,
      Kr = 100,
      Cr = (0, pr.k)(',"domSegments":[]');

    function br(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sr;
      const {
        domSegments: br,
        ...kr
      } = rr.manifest, Sr = () => ({
        ...rr,
        manifest: {
          ...kr,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Rr = (0, pr.k)(JSON.stringify(Sr())), Nr = [];
      let yr = {
          request: Sr(),
          items: []
        },
        qr = Rr;
      const Br = (rr, Lr) => {
          var tr;
          return "domSegments" === Lr ? null !== (tr = rr.manifest.domSegments) && void 0 !== tr ? tr : [] : "creatorGrants" === Lr ? rr.creatorGrants : rr.manifest[Lr]
        },
        ar = (rr, Lr, tr) => tr + (rr.length > 0 ? 1 : "domSegments" === Lr.list ? Cr : 0);
      for (const sr of Lr) {
        const rr = (0, pr.k)(JSON.stringify(sr.value));
        let Lr = Br(yr.request, sr.list);
        yr.items.length > 0 && (qr + ar(Lr, sr, rr) > tr || Lr.length >= Kr) && (Nr.push(yr), yr = {
          request: Sr(),
          items: []
        }, qr = Rr, Lr = Br(yr.request, sr.list)), qr += ar(Lr, sr, rr), "domSegments" === sr.list && (yr.request.manifest.domSegments = Lr), Lr.push(sr.value), yr.items.push(sr)
      }
      return Nr.push(yr), Nr
    }

    function kr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sr;
      return br(rr, function(rr) {
        var Lr;
        return [...rr.creatorGrants.map((rr => ({
          list: "creatorGrants",
          value: rr
        }))), ...rr.manifest.games.map((rr => ({
          list: "games",
          value: rr
        }))), ...rr.manifest.videoSegments.map((rr => ({
          list: "videoSegments",
          value: rr
        }))), ...rr.manifest.telemetrySegments.map((rr => ({
          list: "telemetrySegments",
          value: rr
        }))), ...(null !== (Lr = rr.manifest.domSegments) && void 0 !== Lr ? Lr : []).map((rr => ({
          list: "domSegments",
          value: rr
        })))]
      }(rr), Lr).map((rr => {
        let {
          request: Lr
        } = rr;
        return Lr
      }))
    }
  },
  42290: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr extends Error {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(rr), this.status = Lr, this.storageCode = tr
      }
    }
  },
  42268: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      f: () => kr,
      j: () => sr,
      k: () => Kr,
      l: () => pr,
      p: () => Cr
    });
    const pr = "/index/replay/segment-upload-url",
      sr = "/index/replay/manifest";
    const Kr = 65536;

    function Cr(rr) {
      return {
        count: Math.ceil(rr.segmentDurationMs / rr.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * rr.bitrate / 8 * (rr.partDurationMs / 1e3)) + 32768
      }
    }
    const br = 24576,
      kr = (Math.ceil(br / 3), 432e5)
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);