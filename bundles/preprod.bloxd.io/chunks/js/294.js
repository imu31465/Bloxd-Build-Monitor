export const id = 294;
export const ids = [294];
export const modules = {
  40945: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr
    });
    var mr = or(6518);
    const xr = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function Vr(rr) {
      return new Promise(((Wr, or) => {
        rr.onsuccess = () => {
          Wr(rr.result)
        }, rr.onerror = () => {
          or(rr.error)
        }
      }))
    }

    function Zr(rr) {
      return new Promise(((Wr, or) => {
        rr.oncomplete = () => {
          Wr()
        }, rr.onerror = () => {
          or(rr.error)
        }, rr.onabort = () => {
          var Wr;
          or(null !== (Wr = rr.error) && void 0 !== Wr ? Wr : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function dr(rr) {
      return IDBKeyRange.bound([rr], [rr, []])
    }

    function Rr(rr, Wr) {
      return IDBKeyRange.bound([rr, Wr], [rr, Wr, []])
    }
    class gr {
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
        this.write(["recordings"], (Wr => {
          Wr.objectStore("recordings").put(rr)
        }))
      }
      putVideoSequence(rr, Wr, or) {
        this.write(["recordings", "videoSequences"], (mr => {
          mr.objectStore("recordings").put(rr), mr.objectStore("videoSequences").put({
            recordingId: rr.recordingId,
            segmentId: Wr,
            sequence: or
          })
        }))
      }
      appendVideo(rr, Wr) {
        this.write(["videoHeaders", "videoChunks"], (or => {
          or.objectStore("videoHeaders").put(rr);
          const mr = or.objectStore("videoChunks");
          for (const rr of Wr) mr.put(rr)
        }))
      }
      putVideoProgress(rr, Wr) {
        this.write(["videoProgress", "videoChunks"], (or => {
          if (or.objectStore("videoProgress").put(rr), Wr > 0) {
            const {
              recordingId: mr,
              segmentId: xr
            } = rr;
            or.objectStore("videoChunks").delete(IDBKeyRange.bound([mr, xr, 0], [mr, xr, Wr], !1, !0))
          }
        }))
      }
      removeVideoChunks(rr, Wr) {
        this.write(["videoChunks"], (or => {
          or.objectStore("videoChunks").delete(Rr(rr, Wr))
        }))
      }
      removeVideo(rr, Wr) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (or => {
          or.objectStore("videoHeaders").delete([rr, Wr]), or.objectStore("videoChunks").delete(Rr(rr, Wr)), or.objectStore("videoSequences").delete([rr, Wr]), or.objectStore("videoProgress").delete([rr, Wr])
        }))
      }
      putTelemetry(rr) {
        this.write(["telemetry"], (Wr => {
          Wr.objectStore("telemetry").put(rr)
        }))
      }
      removeTelemetry(rr, Wr) {
        this.write(["telemetry"], (or => {
          or.objectStore("telemetry").delete([rr, Wr])
        }))
      }
      putDom(rr) {
        this.write(["dom"], (Wr => {
          Wr.objectStore("dom").put(rr)
        }))
      }
      queueDom(rr, Wr, or) {
        this.write(["recordings", "dom", "domTail"], (mr => {
          mr.objectStore("recordings").put(rr), mr.objectStore("dom").put(Wr), mr.objectStore("domTail").delete(Rr(Wr.recordingId, or))
        }), (mr => {
          console.warn(`Session replay couldn't journal page recording chunk ${Wr.sequence}; a closing tab may lose it.`, mr), this.write(["recordings", "domTail"], (mr => {
            mr.objectStore("recordings").put(rr), mr.objectStore("domTail").delete(Rr(Wr.recordingId, or))
          }))
        }))
      }
      putDomTail(rr) {
        this.tailRecordings.add(rr.recordingId), this.write(["domTail"], (Wr => {
          Wr.objectStore("domTail").put(rr)
        }))
      }
      removeDomTail(rr, Wr) {
        this.write(["domTail"], (or => {
          or.objectStore("domTail").delete(Rr(rr, Wr))
        }))
      }
      removeDom(rr, Wr) {
        this.write(["dom"], (or => {
          or.objectStore("dom").delete([rr, Wr])
        }))
      }
      putTimeline(rr) {
        this.write(["timeline"], (Wr => {
          Wr.objectStore("timeline").put(rr)
        }))
      }
      removeTimeline(rr, Wr) {
        0 !== Wr.length && this.write(["timeline"], (or => {
          const mr = or.objectStore("timeline");
          for (const xr of Wr) mr.delete([rr, xr])
        }))
      }
      async listRecordings() {
        const rr = await this.open();
        return await Vr(rr.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(rr) {
        const Wr = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          or = dr(rr.recordingId),
          mr = rr => Vr(Wr.objectStore(rr).getAll(or)),
          [xr, Zr, Rr, gr, Xr, nr, Sr, Er] = await Promise.all([mr("videoHeaders"), mr("videoChunks"), mr("videoSequences"), mr("videoProgress"), mr("telemetry"), mr("dom"), mr("domTail"), mr("timeline")]);
        return {
          recording: rr,
          telemetry: Xr,
          dom: nr,
          domTails: Sr,
          timeline: Er,
          video: xr.map((rr => {
            var Wr, or, mr;
            return {
              header: rr,
              sequence: null !== (Wr = null === (or = Rr.find((Wr => Wr.segmentId === rr.segmentId))) || void 0 === or ? void 0 : or.sequence) && void 0 !== Wr ? Wr : null,
              progress: null !== (mr = gr.find((Wr => Wr.segmentId === rr.segmentId))) && void 0 !== mr ? mr : null,
              chunks: Zr.filter((Wr => Wr.segmentId === rr.segmentId))
            }
          }))
        }
      }
      async deleteRecording(rr) {
        const Wr = (await this.open()).transaction([...xr], "readwrite");
        Wr.objectStore("recordings").delete(rr);
        for (const or of xr.slice(1)) Wr.objectStore(or).delete(dr(rr));
        await Zr(Wr)
      }
      async forgetSent(rr, Wr) {
        const or = (await this.open()).transaction([...xr], "readwrite"),
          {
            recordingId: mr
          } = rr;
        or.objectStore("recordings").put(rr);
        for (const xr of Wr.videoSegmentIds) or.objectStore("videoHeaders").delete([mr, xr]), or.objectStore("videoChunks").delete(Rr(mr, xr)), or.objectStore("videoSequences").delete([mr, xr]), or.objectStore("videoProgress").delete([mr, xr]);
        for (const xr of Wr.telemetrySequences) or.objectStore("telemetry").delete([mr, xr]);
        for (const xr of Wr.domSequences) or.objectStore("dom").delete([mr, xr]);
        for (const xr of Wr.domTailChunks) or.objectStore("domTail").delete(Rr(mr, xr));
        for (const xr of Wr.timelineUuids) or.objectStore("timeline").delete([mr, xr]);
        await Zr(or)
      }
      write(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rr => {
          this.fail(rr)
        };
        if (this.failed) return;
        const mr = mr => {
          try {
            var xr;
            const Vr = mr.transaction(rr, "readwrite");
            Wr(Vr), null === (xr = Vr.commit) || void 0 === xr || xr.call(Vr), Zr(Vr).catch(or)
          } catch (Vr) {
            or(Vr)
          }
        };
        null === this.db ? this.open().then(mr, (rr => {
          this.fail(rr)
        })) : mr(this.db)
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
          const Wr = this.db.transaction(["domTail"], "readwrite");
          for (const rr of this.tailRecordings) Wr.objectStore("domTail").delete(dr(rr));
          Zr(Wr).catch(rr)
        } catch (Wr) {
          rr(Wr)
        }
      }
      open() {
        return this.opening ??= new Promise(((rr, Wr) => {
          const or = indexedDB.open(mr.n, 5);
          or.onupgradeneeded = rr => {
            const Wr = or.result;
            rr.oldVersion < 1 && (Wr.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), Wr.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), Wr.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), Wr.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), Wr.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), rr.oldVersion < 2 && Wr.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), rr.oldVersion < 3 && Wr.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), rr.oldVersion < 4 && Wr.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), Wr.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let xr = !1;
          or.onblocked = () => {
            xr = !0, Wr(new Error("An older tab holds the upload journal at an earlier version"))
          }, or.onsuccess = () => {
            xr ? or.result.close() : (this.db = or.result, this.db.onversionchange = () => {
              var rr;
              this.dropTails(), null === (rr = this.db) || void 0 === rr || rr.close(), this.db = null, this.opening = null
            }, rr(or.result))
          }, or.onerror = () => {
            Wr(or.error)
          }
        })), this.opening
      }
    }
  },
  40902: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Rr,
      i: () => Vr,
      k: () => dr
    });
    var mr = or(40887);
    const xr = new TextEncoder;

    function Vr(rr, Wr) {
      return new Blob([xr.encode(`${JSON.stringify(rr)}\n`), Wr], {
        type: "text/plain"
      })
    }
    class Zr {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = rr, this.relay = Wr, this.nowMs = or, this.refused = !1, this.skipUntilMs = 0
      }
      async send(rr, Wr, or, xr, Zr) {
        if (this.goesDirect(Wr, or)) return null;
        const dr = Vr({
            token: this.token,
            contentType: or,
            target: rr
          }, Wr),
          Rr = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: dr,
            signal: xr
          };
        let gr;
        try {
          const rr = Wr.byteLength <= mr.e ? await mr.i.fetch(this.relay.url, Rr, dr.size, or) : await fetch(this.relay.url, Rr);
          if (!rr.ok) throw new Error(`HTTP ${rr.status}`);
          if (gr = await rr.json(), "refused" !== gr.outcome && ("forwarded" !== gr.outcome || !Number.isInteger(gr.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(gr)}`)
        } catch (Xr) {
          if (!0 === (null === Zr || void 0 === Zr ? void 0 : Zr.aborted)) throw Xr;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Xr), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === gr.outcome ? (console.info(`Session replay's part joiner refused to relay (${gr.reason}); uploading straight to storage.`), this.refused = !0, null) : gr.status
      }
      beacon(rr, Wr, or, mr) {
        if (this.goesDirect(Wr, or)) return null;
        const xr = Vr({
          token: this.token,
          contentType: or,
          target: rr
        }, Wr);
        return mr.sendUploadBeacon(this.relay.url, xr, xr.size)
      }
      goesDirect(rr, Wr) {
        return this.refused || this.nowMs() < this.skipUntilMs || rr.byteLength > this.relay.maxBytes || "video/mp4" === Wr
      }
    }

    function dr(rr) {
      return void 0 === (null === rr || void 0 === rr ? void 0 : rr.relay) ? null : new Zr(rr.token, rr.relay)
    }
    class Rr {
      constructor() {
        this.relays = new Map
      }
      for (rr) {
        let Wr = this.relays.get(rr.recordingId);
        return void 0 === Wr && (Wr = dr(rr.partJoiner), this.relays.set(rr.recordingId, Wr)), Wr
      }
    }
  },
  40913: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Br,
      e: () => Er,
      g: () => Rr
    });
    var mr = or(40887),
      xr = or(1354),
      Vr = or(40906);
    const Zr = 1024;

    function dr(rr) {
      return 6e4 + Math.ceil(rr / 16384 * 1e3)
    }

    function Rr(rr, Wr, or) {
      const xr = new FormData;
      let Vr = Wr.byteLength + Zr;
      for (const [Zr, dr] of Object.entries(rr.fields)) xr.append(Zr, dr), Vr += (0, mr.k)(Zr) + (0, mr.k)(dr);
      return xr.append("file", new Blob([Wr], {
        type: or
      })), {
        form: xr,
        byteLength: Vr
      }
    }

    function gr(rr, Wr, or) {
      return new Vr.e(`Segment ${rr} failed with ${Wr}${null===or?"":` (${or})`}`, Wr, or)
    }

    function Xr(rr) {
      if (rr < 200 || rr > 299) throw gr("POST", rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function nr(rr, Wr) {
      if ((rr < 200 || rr > 299) && (!Wr || 412 !== rr)) throw gr("PUT", rr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function Sr(rr) {
      var Wr, or;
      if (rr.ok) return null;
      let mr;
      try {
        mr = await rr.text()
      } catch (xr) {
        return console.warn("Session replay couldn't read storage's error answer", xr), null
      }
      return null !== (Wr = null === (or = /<Code>([^<]+)<\/Code>/.exec(mr)) || void 0 === or ? void 0 : or[1]) && void 0 !== Wr ? Wr : null
    }
    class Er {
      constructor(rr) {
        var Wr;
        let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = rr, this.deadline = void 0, this.relay = void 0, this.deadline = or.deadline, this.relay = null !== (Wr = or.relay) && void 0 !== Wr ? Wr : null
      }
      requestPutUrl(rr) {
        return this.presign(rr)
      }
      requestPostTargets(rr) {
        return this.presign(rr)
      }
      async presign(rr) {
        const Wr = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(rr),
          signal: this.signal(6e4)
        });
        if (!Wr.ok) throw new Vr.e(`Segment presign failed with ${Wr.status}`, Wr.status);
        return await Wr.json()
      }
      async put(rr, Wr, or, xr) {
        const Vr = await this.sendThroughRelay({
          method: "PUT",
          url: rr,
          ifNoneMatch: xr
        }, Wr, or);
        if (null !== Vr) return void nr(Vr, xr);
        const Zr = {
            method: "PUT",
            headers: {
              "Content-Type": or,
              ...xr ? {
                "If-None-Match": "*"
              } : {}
            },
            body: Wr,
            signal: this.signal(dr(Wr.byteLength))
          },
          Rr = Wr.byteLength <= mr.e ? await mr.i.fetch(rr, Zr, Wr.byteLength, or) : await fetch(rr, Zr);
        nr(Rr.status, xr, await Sr(Rr))
      }
      async post(rr, Wr, or) {
        const xr = await this.sendThroughRelay({
          method: "POST",
          url: rr.url,
          fields: rr.fields
        }, Wr, or);
        if (null !== xr) return void Xr(xr);
        const {
          form: Vr,
          byteLength: Zr
        } = Rr(rr, Wr, or), gr = {
          method: "POST",
          body: Vr,
          signal: this.signal(dr(Zr))
        }, nr = Zr <= mr.e ? await mr.i.fetch(rr.url, gr, Zr, or) : await fetch(rr.url, gr);
        Xr(nr.status, await Sr(nr))
      }
      async sendThroughRelay(rr, Wr, or) {
        return null === this.relay ? null : await this.relay.send(rr, Wr, or, this.signal(dr(Wr.byteLength)), this.deadline)
      }
      signal(rr) {
        const Wr = (0, xr.u)(rr);
        return void 0 === this.deadline ? Wr : (0, xr.j)([this.deadline, Wr])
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
  40858: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(39525),
      xr = or.n(mr);

    function Vr() {
      return xr()('(()=>{var rr={5:(rr,Wr,or)=>{function mr(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function xr(rr){return rr instanceof Uint8Array&&(!mr()||!Buffer.isBuffer(rr))}function Vr(rr){return rr instanceof ArrayBuffer}function Zr(rr){return!!mr()&&Buffer.isBuffer(rr)}var dr=or(11).c,Rr=or(13).e,gr="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";Wr.c=function(rr){if(!xr(rr)&&!Vr(rr)&&!Zr(rr))throw new TypeError(gr);var Wr=!1,or=!1;xr(rr)?Wr=!0:Vr(rr)&&(or=!0,rr=new Uint8Array(rr));var mr,dr,Xr,nr=new Rr(rr),Sr=nr.maxCompressedLength();if(Wr?(mr=new Uint8Array(Sr),Xr=nr.compressToBuffer(mr)):or?(mr=new ArrayBuffer(Sr),dr=new Uint8Array(mr),Xr=nr.compressToBuffer(dr)):(mr=Buffer.alloc(Sr),Xr=nr.compressToBuffer(mr)),!mr.slice){var Er=new Uint8Array(Array.prototype.slice.call(mr,0,Xr));if(Wr)return Er;if(or)return Er.buffer;throw new Error("Not implemented")}return mr.slice(0,Xr)}},13:(rr,Wr)=>{var or=new Array(15);function mr(rr,Wr){return 506832829*rr>>>Wr}function xr(rr,Wr){return rr[Wr]+(rr[Wr+1]<<8)+(rr[Wr+2]<<16)+(rr[Wr+3]<<24)}function Vr(rr,Wr,or){return rr[Wr]===rr[or]&&rr[Wr+1]===rr[or+1]&&rr[Wr+2]===rr[or+2]&&rr[Wr+3]===rr[or+3]}function Zr(rr,Wr,or,mr,xr){return or<=60?(mr[xr]=or-1<<2,xr+=1):or<256?(mr[xr]=240,mr[xr+1]=or-1,xr+=2):(mr[xr]=244,mr[xr+1]=or-1&255,mr[xr+2]=or-1>>>8,xr+=3),function(rr,Wr,or,mr,xr){var Vr;for(Vr=0;Vr<xr;Vr++)or[mr+Vr]=rr[Wr+Vr]}(rr,Wr,mr,xr,or),xr+or}function dr(rr,Wr,or,mr){return mr<12&&or<2048?(rr[Wr]=1+(mr-4<<2)+(or>>>8<<5),rr[Wr+1]=255&or,Wr+2):(rr[Wr]=2+(mr-1<<2),rr[Wr+1]=255&or,rr[Wr+2]=or>>>8,Wr+3)}function Rr(rr,Wr,or,mr){for(;mr>=68;)Wr=dr(rr,Wr,or,64),mr-=64;return mr>64&&(Wr=dr(rr,Wr,or,60),mr-=60),dr(rr,Wr,or,mr)}function gr(rr,Wr,dr,gr,Xr){for(var nr=1;1<<nr<=dr&&nr<=14;)nr+=1;var Sr=32-(nr-=1);"undefined"===typeof or[nr]&&(or[nr]=new Uint16Array(1<<nr));var Er,Br=or[nr];for(Er=0;Er<Br.length;Er++)Br[Er]=0;var Nr,Ur,zr,Dr,pr,Kr,Lr,lr,Qr,Fr,ar=Wr+dr,Cr=Wr,Ar=Wr,fr=!0;if(dr>=15)for(Nr=ar-15,zr=mr(xr(rr,Wr+=1),Sr);fr;){Kr=32,Dr=Wr;do{if(Ur=zr,Lr=Kr>>>5,Kr+=1,Dr=(Wr=Dr)+Lr,Wr>Nr){fr=!1;break}zr=mr(xr(rr,Dr),Sr),pr=Cr+Br[Ur],Br[Ur]=Wr-Cr}while(!Vr(rr,Wr,pr));if(!fr)break;Xr=Zr(rr,Ar,Wr-Ar,gr,Xr);do{for(lr=Wr,Qr=4;Wr+Qr<ar&&rr[Wr+Qr]===rr[pr+Qr];)Qr+=1;if(Wr+=Qr,Xr=Rr(gr,Xr,lr-pr,Qr),Ar=Wr,Wr>=Nr){fr=!1;break}Br[mr(xr(rr,Wr-1),Sr)]=Wr-1-Cr,pr=Cr+Br[Fr=mr(xr(rr,Wr),Sr)],Br[Fr]=Wr-Cr}while(Vr(rr,Wr,pr));if(!fr)break;zr=mr(xr(rr,Wr+=1),Sr)}return Ar<ar&&(Xr=Zr(rr,Ar,ar-Ar,gr,Xr)),Xr}function Xr(rr){this.array=rr}Xr.prototype.maxCompressedLength=function(){var rr=this.array.length;return 32+rr+Math.floor(rr/6)},Xr.prototype.compressToBuffer=function(rr){var Wr,or=this.array,mr=or.length,xr=0,Vr=0;for(Vr=function(rr,Wr,or){do{Wr[or]=127&rr,(rr>>>=7)>0&&(Wr[or]+=128),or+=1}while(rr>0);return or}(mr,rr,Vr);xr<mr;)Vr=gr(or,xr,Wr=Math.min(mr-xr,65536),rr,Vr),xr+=Wr;return Vr},Wr.e=Xr},11:(rr,Wr)=>{var or=[0,255,65535,16777215,4294967295];function mr(rr,Wr,or,mr,xr){var Vr;for(Vr=0;Vr<xr;Vr++)or[mr+Vr]=rr[Wr+Vr]}function xr(rr,Wr,or,mr){var xr;for(xr=0;xr<mr;xr++)rr[Wr+xr]=rr[Wr-or+xr]}function Vr(rr){this.array=rr,this.pos=0}Vr.prototype.readUncompressedLength=function(){for(var rr,Wr,or=0,mr=0;mr<32&&this.pos<this.array.length;){if(rr=this.array[this.pos],this.pos+=1,(Wr=127&rr)<<mr>>>mr!==Wr)return-1;if(or|=Wr<<mr,rr<128)return or;mr+=7}return-1},Vr.prototype.uncompressToBuffer=function(rr){for(var Wr,Vr,Zr,dr,Rr=this.array,gr=Rr.length,Xr=this.pos,nr=0;Xr<Rr.length;)if(Wr=Rr[Xr],Xr+=1,0===(3&Wr)){if((Vr=1+(Wr>>>2))>60){if(Xr+3>=gr)return!1;Zr=Vr-60,Vr=1+((Vr=Rr[Xr]+(Rr[Xr+1]<<8)+(Rr[Xr+2]<<16)+(Rr[Xr+3]<<24))&or[Zr]),Xr+=Zr}if(Xr+Vr>gr)return!1;mr(Rr,Xr,rr,nr,Vr),Xr+=Vr,nr+=Vr}else{switch(3&Wr){case 1:Vr=4+(Wr>>>2&7),dr=Rr[Xr]+(Wr>>>5<<8),Xr+=1;break;case 2:if(Xr+1>=gr)return!1;Vr=1+(Wr>>>2),dr=Rr[Xr]+(Rr[Xr+1]<<8),Xr+=2;break;case 3:if(Xr+3>=gr)return!1;Vr=1+(Wr>>>2),dr=Rr[Xr]+(Rr[Xr+1]<<8)+(Rr[Xr+2]<<16)+(Rr[Xr+3]<<24),Xr+=4}if(0===dr||dr>nr)return!1;xr(rr,nr,dr,Vr),nr+=Vr}return!0},Wr.c=Vr}},Wr={};var or=function or(mr){var xr=Wr[mr];if(void 0!==xr)return xr.exports;var Vr=Wr[mr]={exports:{}};return rr[mr](Vr,Vr.exports,or),Vr.exports}(5);function mr(rr){const Wr=(new TextEncoder).encode(rr);return{bytes:(0,or.c)(Wr),inflatedBytes:Wr.byteLength}}const xr=self;self.onmessage=rr=>{const{id:Wr,text:or}=rr.data,Vr={id:Wr,...mr(or)};xr.postMessage(Vr,[Vr.bytes.buffer])}})();', "Worker", void 0, or.p + "replayDomChunk.worker.9e68dba4.worker.js")
    }
    class Zr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = rr, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(rr) {
        return new Promise(((Wr, or) => {
          var mr;
          const xr = null !== (mr = this.worker) && void 0 !== mr ? mr : this.start();
          if (null === xr) return void or(this.failure);
          const Vr = this.nextId++;
          this.waiting.set(Vr, {
            resolve: Wr,
            reject: or
          });
          const Zr = {
            id: Vr,
            text: rr
          };
          xr.postMessage(Zr), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Vr
        } catch (rr) {
          return this.broke(`didn't start: ${String(rr)}`), null
        }
        return this.worker.onmessage = rr => {
          const {
            id: Wr,
            bytes: or,
            inflatedBytes: mr
          } = rr.data, xr = this.waiting.get(Wr);
          this.waiting.delete(Wr), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === xr || void 0 === xr || xr.resolve({
            bytes: or,
            inflatedBytes: mr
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
        var Wr;
        this.failure ??= rr, this.stopWatchdog(), null === (Wr = this.worker) || void 0 === Wr || Wr.terminate(), this.worker = null;
        for (const {
            reject: or
          }
          of this.waiting.values()) or(rr);
        this.waiting.clear()
      }
    }
  },
  40827: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr
    });
    var mr = or(40835);

    function xr(rr) {
      const Wr = (new TextEncoder).encode(rr);
      return {
        bytes: (0, mr.c)(Wr),
        inflatedBytes: Wr.byteLength
      }
    }
  },
  40862: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr
    });
    const mr = 20;
    let xr = Date.now() - performance.now();

    function Vr() {
      const rr = performance.now(),
        Wr = Date.now();
      return Math.abs(Wr - (rr + xr)) > mr && (xr = Wr - rr), rr + xr
    }
  },
  40865: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(40874),
      xr = or(40878),
      Vr = or(1343);

    function Zr() {
      return {
        segmentUploadUrl: `${Vr.clientSideServerUrls.indexUrl}${mr.k}`,
        manifestUrl: `${Vr.clientSideServerUrls.indexUrl}${mr.h}`,
        timeline: {
          url: `${Vr.clientSideServerUrls.indexUrl}${xr.k}`,
          maxEvents: xr.e,
          maxBodyBytes: xr.d
        }
      }
    }
  },
  40887: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr,
      i: () => Zr,
      k: () => Vr
    });
    var mr = or(1978);
    const xr = 32768;

    function Vr(rr) {
      return (new TextEncoder).encode(rr).byteLength
    }
    const Zr = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(rr, Wr, or, xr, Vr) {
        if (this.inFlightBytes + or > 49152) return await fetch(rr, Wr);
        this.inFlightBytes += or, this.countLabel(xr, 1), null === Vr || void 0 === Vr || Vr(!0);
        const Zr = () => {
          this.inFlightBytes -= or, this.countLabel(xr, -1)
        };
        let dr;
        try {
          dr = await fetch(rr, {
            ...Wr,
            keepalive: !0
          })
        } catch (gr) {
          var Rr;
          if (Zr(), null !== (Rr = Wr.signal) && void 0 !== Rr && Rr.aborted || (0, mr.e)()) throw gr;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", gr), null === Vr || void 0 === Vr || Vr(!1), await fetch(rr, Wr)
        }
        return Zr(), dr
      }
      isInFlight(rr) {
        var Wr;
        return (null !== (Wr = this.inFlightLabels.get(rr)) && void 0 !== Wr ? Wr : 0) > 0
      }
      sendBeacon(rr, Wr) {
        const or = Vr(Wr);
        return !(this.inFlightBytes + or > 57344) && this.beaconSent(navigator.sendBeacon(rr, new Blob([Wr], {
          type: "text/plain"
        })), or)
      }
      sendUploadBeacon(rr, Wr, or) {
        return !(this.inFlightBytes + or > 40960) && this.beaconSent(navigator.sendBeacon(rr, Wr), or)
      }
      countLabel(rr, Wr) {
        var or;
        void 0 !== rr && this.inFlightLabels.set(rr, (null !== (or = this.inFlightLabels.get(rr)) && void 0 !== or ? or : 0) + Wr)
      }
      beaconSent(rr, Wr) {
        return rr && (this.inFlightBytes += Wr, setTimeout((() => {
          this.inFlightBytes -= Wr
        }), 1e4)), rr
      }
    }
  },
  40891: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(40887),
      xr = or(1354);
    const Vr = 6e4;
    async function Zr(rr, Wr) {
      const or = JSON.stringify(Wr);
      try {
        const Wr = await mr.i.fetch(rr, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: or,
          signal: (0, xr.u)(Vr)
        }, (0, mr.k)(or));
        return await async function(rr) {
          if (!rr.ok) return 413 === rr.status ? "refused" : "retryLater";
          const Wr = await rr.json();
          return "rejected" in Wr ? (console.warn(`Session replay manifest refused: ${Wr.reason}`), Wr.retryable ? "retryLater" : "refused") : "uploaded"
        }(Wr)
      } catch (Zr) {
        return console.warn("Session replay manifest upload failed.", Zr), "retryLater"
      }
    }
  },
  40898: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      e: () => Rr
    });
    var mr = or(40887);
    const xr = 16384,
      Vr = 100,
      Zr = (0, mr.k)(',"domSegments":[]');

    function dr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xr;
      const {
        domSegments: dr,
        ...Rr
      } = rr.manifest, gr = () => ({
        ...rr,
        manifest: {
          ...Rr,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Xr = (0, mr.k)(JSON.stringify(gr())), nr = [];
      let Sr = {
          request: gr(),
          items: []
        },
        Er = Xr;
      const Br = (rr, Wr) => {
          var or;
          return "domSegments" === Wr ? null !== (or = rr.manifest.domSegments) && void 0 !== or ? or : [] : "creatorGrants" === Wr ? rr.creatorGrants : rr.manifest[Wr]
        },
        Nr = (rr, Wr, or) => or + (rr.length > 0 ? 1 : "domSegments" === Wr.list ? Zr : 0);
      for (const xr of Wr) {
        const rr = (0, mr.k)(JSON.stringify(xr.value));
        let Wr = Br(Sr.request, xr.list);
        Sr.items.length > 0 && (Er + Nr(Wr, xr, rr) > or || Wr.length >= Vr) && (nr.push(Sr), Sr = {
          request: gr(),
          items: []
        }, Er = Xr, Wr = Br(Sr.request, xr.list)), Er += Nr(Wr, xr, rr), "domSegments" === xr.list && (Sr.request.manifest.domSegments = Wr), Wr.push(xr.value), Sr.items.push(xr)
      }
      return nr.push(Sr), nr
    }

    function Rr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xr;
      return dr(rr, function(rr) {
        var Wr;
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
        }))), ...(null !== (Wr = rr.manifest.domSegments) && void 0 !== Wr ? Wr : []).map((rr => ({
          list: "domSegments",
          value: rr
        })))]
      }(rr), Wr).map((rr => {
        let {
          request: Wr
        } = rr;
        return Wr
      }))
    }
  },
  40906: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr
    });
    class mr extends Error {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(rr), this.status = Wr, this.storageCode = or
      }
    }
  },
  40878: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      e: () => Vr,
      g: () => Zr,
      i: () => dr,
      k: () => mr
    });
    const mr = "/index/replay/timeline",
      xr = 102400,
      Vr = 100,
      Zr = 64,
      dr = 32768
  },
  40874: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      e: () => Rr,
      h: () => xr,
      i: () => Vr,
      k: () => mr,
      n: () => Zr
    });
    const mr = "/index/replay/segment-upload-url",
      xr = "/index/replay/manifest";
    const Vr = 65536;

    function Zr(rr) {
      return {
        count: Math.ceil(rr.segmentDurationMs / rr.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * rr.bitrate / 8 * (rr.partDurationMs / 1e3)) + 32768
      }
    }
    const dr = 24576,
      Rr = (Math.ceil(dr / 3), 432e5)
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);