export const id = 334;
export const ids = [334];
export const modules = {
  42470: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Lw
    });
    var Fw = Uw(7274);
    const Dw = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function uw(ww) {
      return new Promise(((Pw, Uw) => {
        ww.onsuccess = () => {
          Pw(ww.result)
        }, ww.onerror = () => {
          Uw(ww.error)
        }
      }))
    }

    function jw(ww) {
      return new Promise(((Pw, Uw) => {
        ww.oncomplete = () => {
          Pw()
        }, ww.onerror = () => {
          Uw(ww.error)
        }, ww.onabort = () => {
          var Pw;
          Uw(null !== (Pw = ww.error) && void 0 !== Pw ? Pw : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function pw(ww) {
      return IDBKeyRange.bound([ww], [ww, []])
    }

    function ow(ww, Pw) {
      return IDBKeyRange.bound([ww, Pw], [ww, Pw, []])
    }
    class Lw {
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
      putRecording(ww) {
        this.write(["recordings"], (Pw => {
          Pw.objectStore("recordings").put(ww)
        }))
      }
      putVideoSequence(ww, Pw, Uw) {
        this.write(["recordings", "videoSequences"], (Fw => {
          Fw.objectStore("recordings").put(ww), Fw.objectStore("videoSequences").put({
            recordingId: ww.recordingId,
            segmentId: Pw,
            sequence: Uw
          })
        }))
      }
      appendVideo(ww, Pw) {
        this.write(["videoHeaders", "videoChunks"], (Uw => {
          Uw.objectStore("videoHeaders").put(ww);
          const Fw = Uw.objectStore("videoChunks");
          for (const ww of Pw) Fw.put(ww)
        }))
      }
      putVideoProgress(ww, Pw) {
        this.write(["videoProgress", "videoChunks"], (Uw => {
          if (Uw.objectStore("videoProgress").put(ww), Pw > 0) {
            const {
              recordingId: Fw,
              segmentId: Dw
            } = ww;
            Uw.objectStore("videoChunks").delete(IDBKeyRange.bound([Fw, Dw, 0], [Fw, Dw, Pw], !1, !0))
          }
        }))
      }
      removeVideoChunks(ww, Pw) {
        this.write(["videoChunks"], (Uw => {
          Uw.objectStore("videoChunks").delete(ow(ww, Pw))
        }))
      }
      removeVideo(ww, Pw) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Uw => {
          Uw.objectStore("videoHeaders").delete([ww, Pw]), Uw.objectStore("videoChunks").delete(ow(ww, Pw)), Uw.objectStore("videoSequences").delete([ww, Pw]), Uw.objectStore("videoProgress").delete([ww, Pw])
        }))
      }
      putTelemetry(ww) {
        this.write(["telemetry"], (Pw => {
          Pw.objectStore("telemetry").put(ww)
        }))
      }
      removeTelemetry(ww, Pw) {
        this.write(["telemetry"], (Uw => {
          Uw.objectStore("telemetry").delete([ww, Pw])
        }))
      }
      putDom(ww) {
        this.write(["dom"], (Pw => {
          Pw.objectStore("dom").put(ww)
        }))
      }
      queueDom(ww, Pw, Uw) {
        this.write(["recordings", "dom", "domTail"], (Fw => {
          Fw.objectStore("recordings").put(ww), Fw.objectStore("dom").put(Pw), Fw.objectStore("domTail").delete(ow(Pw.recordingId, Uw))
        }), (Fw => {
          console.warn(`Session replay couldn't journal page recording chunk ${Pw.sequence}; a closing tab may lose it.`, Fw), this.write(["recordings", "domTail"], (Fw => {
            Fw.objectStore("recordings").put(ww), Fw.objectStore("domTail").delete(ow(Pw.recordingId, Uw))
          }))
        }))
      }
      putDomTail(ww) {
        this.tailRecordings.add(ww.recordingId), this.write(["domTail"], (Pw => {
          Pw.objectStore("domTail").put(ww)
        }))
      }
      removeDomTail(ww, Pw) {
        this.write(["domTail"], (Uw => {
          Uw.objectStore("domTail").delete(ow(ww, Pw))
        }))
      }
      removeDom(ww, Pw) {
        this.write(["dom"], (Uw => {
          Uw.objectStore("dom").delete([ww, Pw])
        }))
      }
      putTimeline(ww) {
        this.write(["timeline"], (Pw => {
          Pw.objectStore("timeline").put(ww)
        }))
      }
      removeTimeline(ww, Pw) {
        0 !== Pw.length && this.write(["timeline"], (Uw => {
          const Fw = Uw.objectStore("timeline");
          for (const Dw of Pw) Fw.delete([ww, Dw])
        }))
      }
      async listRecordings() {
        const ww = await this.open();
        return await uw(ww.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(ww) {
        const Pw = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          Uw = pw(ww.recordingId),
          Fw = ww => uw(Pw.objectStore(ww).getAll(Uw)),
          [Dw, jw, ow, Lw, Kw, tw, ew, Qw] = await Promise.all([Fw("videoHeaders"), Fw("videoChunks"), Fw("videoSequences"), Fw("videoProgress"), Fw("telemetry"), Fw("dom"), Fw("domTail"), Fw("timeline")]);
        return {
          recording: ww,
          telemetry: Kw,
          dom: tw,
          domTails: ew,
          timeline: Qw,
          video: Dw.map((ww => {
            var Pw, Uw, Fw;
            return {
              header: ww,
              sequence: null !== (Pw = null === (Uw = ow.find((Pw => Pw.segmentId === ww.segmentId))) || void 0 === Uw ? void 0 : Uw.sequence) && void 0 !== Pw ? Pw : null,
              progress: null !== (Fw = Lw.find((Pw => Pw.segmentId === ww.segmentId))) && void 0 !== Fw ? Fw : null,
              chunks: jw.filter((Pw => Pw.segmentId === ww.segmentId))
            }
          }))
        }
      }
      async deleteRecording(ww) {
        const Pw = (await this.open()).transaction([...Dw], "readwrite");
        Pw.objectStore("recordings").delete(ww);
        for (const Uw of Dw.slice(1)) Pw.objectStore(Uw).delete(pw(ww));
        await jw(Pw)
      }
      async forgetSent(ww, Pw) {
        const Uw = (await this.open()).transaction([...Dw], "readwrite"),
          {
            recordingId: Fw
          } = ww;
        Uw.objectStore("recordings").put(ww);
        for (const Dw of Pw.videoSegmentIds) Uw.objectStore("videoHeaders").delete([Fw, Dw]), Uw.objectStore("videoChunks").delete(ow(Fw, Dw)), Uw.objectStore("videoSequences").delete([Fw, Dw]), Uw.objectStore("videoProgress").delete([Fw, Dw]);
        for (const Dw of Pw.telemetrySequences) Uw.objectStore("telemetry").delete([Fw, Dw]);
        for (const Dw of Pw.domSequences) Uw.objectStore("dom").delete([Fw, Dw]);
        for (const Dw of Pw.domTailChunks) Uw.objectStore("domTail").delete(ow(Fw, Dw));
        for (const Dw of Pw.timelineUuids) Uw.objectStore("timeline").delete([Fw, Dw]);
        await jw(Uw)
      }
      write(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ww => {
          this.fail(ww)
        };
        if (this.failed) return;
        const Fw = Fw => {
          try {
            var Dw;
            const uw = Fw.transaction(ww, "readwrite");
            Pw(uw), null === (Dw = uw.commit) || void 0 === Dw || Dw.call(uw), jw(uw).catch(Uw)
          } catch (uw) {
            Uw(uw)
          }
        };
        null === this.db ? this.open().then(Fw, (ww => {
          this.fail(ww)
        })) : Fw(this.db)
      }
      fail(ww) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", ww), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const ww = ww => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", ww)
        };
        try {
          const Pw = this.db.transaction(["domTail"], "readwrite");
          for (const ww of this.tailRecordings) Pw.objectStore("domTail").delete(pw(ww));
          jw(Pw).catch(ww)
        } catch (Pw) {
          ww(Pw)
        }
      }
      open() {
        return this.opening ??= new Promise(((ww, Pw) => {
          const Uw = indexedDB.open(Fw.h, 5);
          Uw.onupgradeneeded = ww => {
            const Pw = Uw.result;
            ww.oldVersion < 1 && (Pw.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), Pw.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), Pw.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), Pw.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), Pw.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), ww.oldVersion < 2 && Pw.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), ww.oldVersion < 3 && Pw.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), ww.oldVersion < 4 && Pw.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), Pw.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let Dw = !1;
          Uw.onblocked = () => {
            Dw = !0, Pw(new Error("An older tab holds the upload journal at an earlier version"))
          }, Uw.onsuccess = () => {
            Dw ? Uw.result.close() : (this.db = Uw.result, this.db.onversionchange = () => {
              var ww;
              this.dropTails(), null === (ww = this.db) || void 0 === ww || ww.close(), this.db = null, this.opening = null
            }, ww(Uw.result))
          }, Uw.onerror = () => {
            Pw(Uw.error)
          }
        })), this.opening
      }
    }
  },
  42442: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      g: () => uw,
      k: () => pw
    });
    var Fw = Uw(42423);
    const Dw = new TextEncoder;

    function uw(ww, Pw) {
      return new Blob([Dw.encode(`${JSON.stringify(ww)}\n`), Pw], {
        type: "text/plain"
      })
    }
    class jw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = ww, this.relay = Pw, this.nowMs = Uw, this.refused = !1, this.skipUntilMs = 0
      }
      async send(ww, Pw, Uw, Dw, jw) {
        if (this.goesDirect(Pw, Uw)) return null;
        const pw = uw({
            token: this.token,
            contentType: Uw,
            target: ww
          }, Pw),
          ow = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: pw,
            signal: Dw
          };
        let Lw;
        try {
          const ww = Pw.byteLength <= Fw.c ? await Fw.d.fetch(this.relay.url, ow, pw.size, Uw) : await fetch(this.relay.url, ow);
          if (!ww.ok) throw new Error(`HTTP ${ww.status}`);
          if (Lw = await ww.json(), "refused" !== Lw.outcome && ("forwarded" !== Lw.outcome || !Number.isInteger(Lw.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Lw)}`)
        } catch (Kw) {
          if (!0 === (null === jw || void 0 === jw ? void 0 : jw.aborted)) throw Kw;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Kw), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === Lw.outcome ? (console.info(`Session replay's part joiner refused to relay (${Lw.reason}); uploading straight to storage.`), this.refused = !0, null) : Lw.status
      }
      beacon(ww, Pw, Uw, Fw) {
        if (this.goesDirect(Pw, Uw)) return null;
        const Dw = uw({
          token: this.token,
          contentType: Uw,
          target: ww
        }, Pw);
        return Fw.sendUploadBeacon(this.relay.url, Dw, Dw.size)
      }
      goesDirect(ww, Pw) {
        return this.refused || this.nowMs() < this.skipUntilMs || ww.byteLength > this.relay.maxBytes || "video/mp4" === Pw
      }
    }

    function pw(ww) {
      return void 0 === (null === ww || void 0 === ww ? void 0 : ww.relay) ? null : new jw(ww.token, ww.relay)
    }
    class ow {
      constructor() {
        this.relays = new Map
      }
      for (ww) {
        let Pw = this.relays.get(ww.recordingId);
        return void 0 === Pw && (Pw = pw(ww.partJoiner), this.relays.set(ww.recordingId, Pw)), Pw
      }
    }
  },
  42451: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => hw,
      h: () => Qw,
      l: () => ow
    });
    var Fw = Uw(42423),
      Dw = Uw(1555),
      uw = Uw(42448);
    const jw = 1024;

    function pw(ww) {
      return 6e4 + Math.ceil(ww / 16384 * 1e3)
    }

    function ow(ww, Pw, Uw) {
      const Dw = new FormData;
      let uw = Pw.byteLength + jw;
      for (const [jw, pw] of Object.entries(ww.fields)) Dw.append(jw, pw), uw += (0, Fw.h)(jw) + (0, Fw.h)(pw);
      return Dw.append("file", new Blob([Pw], {
        type: Uw
      })), {
        form: Dw,
        byteLength: uw
      }
    }

    function Lw(ww, Pw, Uw) {
      return new uw.e(`Segment ${ww} failed with ${Pw}${null===Uw?"":` (${Uw})`}`, Pw, Uw)
    }

    function Kw(ww) {
      if (ww < 200 || ww > 299) throw Lw("POST", ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function tw(ww, Pw) {
      if ((ww < 200 || ww > 299) && (!Pw || 412 !== ww)) throw Lw("PUT", ww, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function ew(ww) {
      var Pw, Uw;
      if (ww.ok) return null;
      let Fw;
      try {
        Fw = await ww.text()
      } catch (Dw) {
        return console.warn("Session replay couldn't read storage's error answer", Dw), null
      }
      return null !== (Pw = null === (Uw = /<Code>([^<]+)<\/Code>/.exec(Fw)) || void 0 === Uw ? void 0 : Uw[1]) && void 0 !== Pw ? Pw : null
    }
    class Qw {
      constructor(ww) {
        var Pw;
        let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = ww, this.deadline = void 0, this.relay = void 0, this.deadline = Uw.deadline, this.relay = null !== (Pw = Uw.relay) && void 0 !== Pw ? Pw : null
      }
      requestPutUrl(ww) {
        return this.presign(ww)
      }
      requestPostTargets(ww) {
        return this.presign(ww)
      }
      async presign(ww) {
        const Pw = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(ww),
          signal: this.signal(6e4)
        });
        if (!Pw.ok) throw new uw.e(`Segment presign failed with ${Pw.status}`, Pw.status);
        return await Pw.json()
      }
      async put(ww, Pw, Uw, Dw) {
        const uw = await this.sendThroughRelay({
          method: "PUT",
          url: ww,
          ifNoneMatch: Dw
        }, Pw, Uw);
        if (null !== uw) return void tw(uw, Dw);
        const jw = {
            method: "PUT",
            headers: {
              "Content-Type": Uw,
              ...Dw ? {
                "If-None-Match": "*"
              } : {}
            },
            body: Pw,
            signal: this.signal(pw(Pw.byteLength))
          },
          ow = Pw.byteLength <= Fw.c ? await Fw.d.fetch(ww, jw, Pw.byteLength, Uw) : await fetch(ww, jw);
        tw(ow.status, Dw, await ew(ow))
      }
      async post(ww, Pw, Uw) {
        const Dw = await this.sendThroughRelay({
          method: "POST",
          url: ww.url,
          fields: ww.fields
        }, Pw, Uw);
        if (null !== Dw) return void Kw(Dw);
        const {
          form: uw,
          byteLength: jw
        } = ow(ww, Pw, Uw), Lw = {
          method: "POST",
          body: uw,
          signal: this.signal(pw(jw))
        }, tw = jw <= Fw.c ? await Fw.d.fetch(ww.url, Lw, jw, Uw) : await fetch(ww.url, Lw);
        Kw(tw.status, await ew(tw))
      }
      async sendThroughRelay(ww, Pw, Uw) {
        return null === this.relay ? null : await this.relay.send(ww, Pw, Uw, this.signal(pw(Pw.byteLength)), this.deadline)
      }
      signal(ww) {
        const Pw = (0, Dw.t)(ww);
        return void 0 === this.deadline ? Pw : (0, Dw.m)([this.deadline, Pw])
      }
    }
    class hw {
      async requestPutUrl(ww) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(ww) {
        return {
          targets: Array.from({
            length: ww.parts.count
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
  42396: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw
    });
    var Fw = Uw(41109),
      Dw = Uw.n(Fw);

    function uw() {
      return Dw()('(()=>{var ww={15:(ww,Pw,Uw)=>{function Fw(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Dw(ww){return ww instanceof Uint8Array&&(!Fw()||!Buffer.isBuffer(ww))}function uw(ww){return ww instanceof ArrayBuffer}function jw(ww){return!!Fw()&&Buffer.isBuffer(ww)}var pw=Uw(22).d,ow=Uw(29).d,Lw="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";Pw.c=function(ww){if(!Dw(ww)&&!uw(ww)&&!jw(ww))throw new TypeError(Lw);var Pw=!1,Uw=!1;Dw(ww)?Pw=!0:uw(ww)&&(Uw=!0,ww=new Uint8Array(ww));var Fw,pw,Kw,tw=new ow(ww),ew=tw.maxCompressedLength();if(Pw?(Fw=new Uint8Array(ew),Kw=tw.compressToBuffer(Fw)):Uw?(Fw=new ArrayBuffer(ew),pw=new Uint8Array(Fw),Kw=tw.compressToBuffer(pw)):(Fw=Buffer.alloc(ew),Kw=tw.compressToBuffer(Fw)),!Fw.slice){var Qw=new Uint8Array(Array.prototype.slice.call(Fw,0,Kw));if(Pw)return Qw;if(Uw)return Qw.buffer;throw new Error("Not implemented")}return Fw.slice(0,Kw)}},29:(ww,Pw)=>{var Uw=new Array(15);function Fw(ww,Pw){return 506832829*ww>>>Pw}function Dw(ww,Pw){return ww[Pw]+(ww[Pw+1]<<8)+(ww[Pw+2]<<16)+(ww[Pw+3]<<24)}function uw(ww,Pw,Uw){return ww[Pw]===ww[Uw]&&ww[Pw+1]===ww[Uw+1]&&ww[Pw+2]===ww[Uw+2]&&ww[Pw+3]===ww[Uw+3]}function jw(ww,Pw,Uw,Fw,Dw){return Uw<=60?(Fw[Dw]=Uw-1<<2,Dw+=1):Uw<256?(Fw[Dw]=240,Fw[Dw+1]=Uw-1,Dw+=2):(Fw[Dw]=244,Fw[Dw+1]=Uw-1&255,Fw[Dw+2]=Uw-1>>>8,Dw+=3),function(ww,Pw,Uw,Fw,Dw){var uw;for(uw=0;uw<Dw;uw++)Uw[Fw+uw]=ww[Pw+uw]}(ww,Pw,Fw,Dw,Uw),Dw+Uw}function pw(ww,Pw,Uw,Fw){return Fw<12&&Uw<2048?(ww[Pw]=1+(Fw-4<<2)+(Uw>>>8<<5),ww[Pw+1]=255&Uw,Pw+2):(ww[Pw]=2+(Fw-1<<2),ww[Pw+1]=255&Uw,ww[Pw+2]=Uw>>>8,Pw+3)}function ow(ww,Pw,Uw,Fw){for(;Fw>=68;)Pw=pw(ww,Pw,Uw,64),Fw-=64;return Fw>64&&(Pw=pw(ww,Pw,Uw,60),Fw-=60),pw(ww,Pw,Uw,Fw)}function Lw(ww,Pw,pw,Lw,Kw){for(var tw=1;1<<tw<=pw&&tw<=14;)tw+=1;var ew=32-(tw-=1);"undefined"===typeof Uw[tw]&&(Uw[tw]=new Uint16Array(1<<tw));var Qw,hw=Uw[tw];for(Qw=0;Qw<hw.length;Qw++)hw[Qw]=0;var Ew,Zw,gw,Ww,nw,sw,aw,Aw,lw,dw,Hw=Pw+pw,qw=Pw,Mw=Pw,mw=!0;if(pw>=15)for(Ew=Hw-15,gw=Fw(Dw(ww,Pw+=1),ew);mw;){sw=32,Ww=Pw;do{if(Zw=gw,aw=sw>>>5,sw+=1,Ww=(Pw=Ww)+aw,Pw>Ew){mw=!1;break}gw=Fw(Dw(ww,Ww),ew),nw=qw+hw[Zw],hw[Zw]=Pw-qw}while(!uw(ww,Pw,nw));if(!mw)break;Kw=jw(ww,Mw,Pw-Mw,Lw,Kw);do{for(Aw=Pw,lw=4;Pw+lw<Hw&&ww[Pw+lw]===ww[nw+lw];)lw+=1;if(Pw+=lw,Kw=ow(Lw,Kw,Aw-nw,lw),Mw=Pw,Pw>=Ew){mw=!1;break}hw[Fw(Dw(ww,Pw-1),ew)]=Pw-1-qw,nw=qw+hw[dw=Fw(Dw(ww,Pw),ew)],hw[dw]=Pw-qw}while(uw(ww,Pw,nw));if(!mw)break;gw=Fw(Dw(ww,Pw+=1),ew)}return Mw<Hw&&(Kw=jw(ww,Mw,Hw-Mw,Lw,Kw)),Kw}function Kw(ww){this.array=ww}Kw.prototype.maxCompressedLength=function(){var ww=this.array.length;return 32+ww+Math.floor(ww/6)},Kw.prototype.compressToBuffer=function(ww){var Pw,Uw=this.array,Fw=Uw.length,Dw=0,uw=0;for(uw=function(ww,Pw,Uw){do{Pw[Uw]=127&ww,(ww>>>=7)>0&&(Pw[Uw]+=128),Uw+=1}while(ww>0);return Uw}(Fw,ww,uw);Dw<Fw;)uw=Lw(Uw,Dw,Pw=Math.min(Fw-Dw,65536),ww,uw),Dw+=Pw;return uw},Pw.d=Kw},22:(ww,Pw)=>{var Uw=[0,255,65535,16777215,4294967295];function Fw(ww,Pw,Uw,Fw,Dw){var uw;for(uw=0;uw<Dw;uw++)Uw[Fw+uw]=ww[Pw+uw]}function Dw(ww,Pw,Uw,Fw){var Dw;for(Dw=0;Dw<Fw;Dw++)ww[Pw+Dw]=ww[Pw-Uw+Dw]}function uw(ww){this.array=ww,this.pos=0}uw.prototype.readUncompressedLength=function(){for(var ww,Pw,Uw=0,Fw=0;Fw<32&&this.pos<this.array.length;){if(ww=this.array[this.pos],this.pos+=1,(Pw=127&ww)<<Fw>>>Fw!==Pw)return-1;if(Uw|=Pw<<Fw,ww<128)return Uw;Fw+=7}return-1},uw.prototype.uncompressToBuffer=function(ww){for(var Pw,uw,jw,pw,ow=this.array,Lw=ow.length,Kw=this.pos,tw=0;Kw<ow.length;)if(Pw=ow[Kw],Kw+=1,0===(3&Pw)){if((uw=1+(Pw>>>2))>60){if(Kw+3>=Lw)return!1;jw=uw-60,uw=1+((uw=ow[Kw]+(ow[Kw+1]<<8)+(ow[Kw+2]<<16)+(ow[Kw+3]<<24))&Uw[jw]),Kw+=jw}if(Kw+uw>Lw)return!1;Fw(ow,Kw,ww,tw,uw),Kw+=uw,tw+=uw}else{switch(3&Pw){case 1:uw=4+(Pw>>>2&7),pw=ow[Kw]+(Pw>>>5<<8),Kw+=1;break;case 2:if(Kw+1>=Lw)return!1;uw=1+(Pw>>>2),pw=ow[Kw]+(ow[Kw+1]<<8),Kw+=2;break;case 3:if(Kw+3>=Lw)return!1;uw=1+(Pw>>>2),pw=ow[Kw]+(ow[Kw+1]<<8)+(ow[Kw+2]<<16)+(ow[Kw+3]<<24),Kw+=4}if(0===pw||pw>tw)return!1;Dw(ww,tw,pw,uw),tw+=uw}return!0},Pw.d=uw}},Pw={};var Uw=function Uw(Fw){var Dw=Pw[Fw];if(void 0!==Dw)return Dw.exports;var uw=Pw[Fw]={exports:{}};return ww[Fw](uw,uw.exports,Uw),uw.exports}(15);function Fw(ww){const Pw=(new TextEncoder).encode(ww);return{bytes:(0,Uw.c)(Pw),inflatedBytes:Pw.byteLength}}const Dw=self;self.onmessage=ww=>{const{id:Pw,text:Uw}=ww.data,uw={id:Pw,...Fw(Uw)};Dw.postMessage(uw,[uw.bytes.buffer])}})();', "Worker", void 0, Uw.p + "replayDomChunk.worker.b603fb20.worker.js")
    }
    class jw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = ww, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(ww) {
        return new Promise(((Pw, Uw) => {
          var Fw;
          const Dw = null !== (Fw = this.worker) && void 0 !== Fw ? Fw : this.start();
          if (null === Dw) return void Uw(this.failure);
          const uw = this.nextId++;
          this.waiting.set(uw, {
            resolve: Pw,
            reject: Uw
          });
          const jw = {
            id: uw,
            text: ww
          };
          Dw.postMessage(jw), this.watchdog ??= this.startWatchdog()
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
          this.worker = new uw
        } catch (ww) {
          return this.broke(`didn't start: ${String(ww)}`), null
        }
        return this.worker.onmessage = ww => {
          const {
            id: Pw,
            bytes: Uw,
            inflatedBytes: Fw
          } = ww.data, Dw = this.waiting.get(Pw);
          this.waiting.delete(Pw), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Dw || void 0 === Dw || Dw.resolve({
            bytes: Uw,
            inflatedBytes: Fw
          })
        }, this.worker.onerror = ww => {
          this.broke(ww.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const ww = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - ww > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(ww) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${ww}`), this.fail(new Error(`page recording worker failed: ${ww}`))
      }
      fail(ww) {
        var Pw;
        this.failure ??= ww, this.stopWatchdog(), null === (Pw = this.worker) || void 0 === Pw || Pw.terminate(), this.worker = null;
        for (const {
            reject: Uw
          }
          of this.waiting.values()) Uw(ww);
        this.waiting.clear()
      }
    }
  },
  42382: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw
    });
    var Fw = Uw(42384);

    function Dw(ww) {
      const Pw = (new TextEncoder).encode(ww);
      return {
        bytes: (0, Fw.c)(Pw),
        inflatedBytes: Pw.byteLength
      }
    }
  },
  42399: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw
    });
    const Fw = 20;
    let Dw = Date.now() - performance.now();

    function uw() {
      const ww = performance.now(),
        Pw = Date.now();
      return Math.abs(Pw - (ww + Dw)) > Fw && (Dw = Pw - ww), ww + Dw
    }
  },
  42406: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw
    });
    var Fw = Uw(42414),
      Dw = Uw(42421),
      uw = Uw(1538);

    function jw() {
      return {
        segmentUploadUrl: `${uw.clientSideServerUrls.indexUrl}${Fw.k}`,
        manifestUrl: `${uw.clientSideServerUrls.indexUrl}${Fw.i}`,
        timeline: {
          url: `${uw.clientSideServerUrls.indexUrl}${Dw.o}`,
          maxEvents: Dw.g,
          maxBodyBytes: Dw.c
        }
      }
    }
  },
  42423: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw,
      d: () => jw,
      h: () => uw
    });
    var Fw = Uw(2247);
    const Dw = 32768;

    function uw(ww) {
      return (new TextEncoder).encode(ww).byteLength
    }
    const jw = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ww, Pw, Uw, Dw, uw) {
        if (this.inFlightBytes + Uw > 49152) return await fetch(ww, Pw);
        this.inFlightBytes += Uw, this.countLabel(Dw, 1), null === uw || void 0 === uw || uw(!0);
        const jw = () => {
          this.inFlightBytes -= Uw, this.countLabel(Dw, -1)
        };
        let pw;
        try {
          pw = await fetch(ww, {
            ...Pw,
            keepalive: !0
          })
        } catch (Lw) {
          var ow;
          if (jw(), null !== (ow = Pw.signal) && void 0 !== ow && ow.aborted || (0, Fw.e)()) throw Lw;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Lw), null === uw || void 0 === uw || uw(!1), await fetch(ww, Pw)
        }
        return jw(), pw
      }
      isInFlight(ww) {
        var Pw;
        return (null !== (Pw = this.inFlightLabels.get(ww)) && void 0 !== Pw ? Pw : 0) > 0
      }
      sendBeacon(ww, Pw) {
        const Uw = uw(Pw);
        return !(this.inFlightBytes + Uw > 57344) && this.beaconSent(navigator.sendBeacon(ww, new Blob([Pw], {
          type: "text/plain"
        })), Uw)
      }
      sendUploadBeacon(ww, Pw, Uw) {
        return !(this.inFlightBytes + Uw > 40960) && this.beaconSent(navigator.sendBeacon(ww, Pw), Uw)
      }
      countLabel(ww, Pw) {
        var Uw;
        void 0 !== ww && this.inFlightLabels.set(ww, (null !== (Uw = this.inFlightLabels.get(ww)) && void 0 !== Uw ? Uw : 0) + Pw)
      }
      beaconSent(ww, Pw) {
        return ww && (this.inFlightBytes += Pw, setTimeout((() => {
          this.inFlightBytes -= Pw
        }), 1e4)), ww
      }
    }
  },
  42431: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw
    });
    var Fw = Uw(42423),
      Dw = Uw(1555);
    const uw = 6e4;
    async function jw(ww, Pw) {
      const Uw = JSON.stringify(Pw);
      try {
        const Pw = await Fw.d.fetch(ww, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: Uw,
          signal: (0, Dw.t)(uw)
        }, (0, Fw.h)(Uw));
        return await async function(ww) {
          if (!ww.ok) return 413 === ww.status ? "refused" : "retryLater";
          const Pw = await ww.json();
          return "rejected" in Pw ? (console.warn(`Session replay manifest refused: ${Pw.reason}`), Pw.retryable ? "retryLater" : "refused") : "uploaded"
        }(Pw)
      } catch (jw) {
        return console.warn("Session replay manifest upload failed.", jw), "retryLater"
      }
    }
  },
  42434: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      d: () => ow
    });
    var Fw = Uw(42423);
    const Dw = 16384,
      uw = 100,
      jw = (0, Fw.h)(',"domSegments":[]');

    function pw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dw;
      const {
        domSegments: pw,
        ...ow
      } = ww.manifest, Lw = () => ({
        ...ww,
        manifest: {
          ...ow,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Kw = (0, Fw.h)(JSON.stringify(Lw())), tw = [];
      let ew = {
          request: Lw(),
          items: []
        },
        Qw = Kw;
      const hw = (ww, Pw) => {
          var Uw;
          return "domSegments" === Pw ? null !== (Uw = ww.manifest.domSegments) && void 0 !== Uw ? Uw : [] : "creatorGrants" === Pw ? ww.creatorGrants : ww.manifest[Pw]
        },
        Ew = (ww, Pw, Uw) => Uw + (ww.length > 0 ? 1 : "domSegments" === Pw.list ? jw : 0);
      for (const Dw of Pw) {
        const ww = (0, Fw.h)(JSON.stringify(Dw.value));
        let Pw = hw(ew.request, Dw.list);
        ew.items.length > 0 && (Qw + Ew(Pw, Dw, ww) > Uw || Pw.length >= uw) && (tw.push(ew), ew = {
          request: Lw(),
          items: []
        }, Qw = Kw, Pw = hw(ew.request, Dw.list)), Qw += Ew(Pw, Dw, ww), "domSegments" === Dw.list && (ew.request.manifest.domSegments = Pw), Pw.push(Dw.value), ew.items.push(Dw)
      }
      return tw.push(ew), tw
    }

    function ow(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dw;
      return pw(ww, function(ww) {
        var Pw;
        return [...ww.creatorGrants.map((ww => ({
          list: "creatorGrants",
          value: ww
        }))), ...ww.manifest.games.map((ww => ({
          list: "games",
          value: ww
        }))), ...ww.manifest.videoSegments.map((ww => ({
          list: "videoSegments",
          value: ww
        }))), ...ww.manifest.telemetrySegments.map((ww => ({
          list: "telemetrySegments",
          value: ww
        }))), ...(null !== (Pw = ww.manifest.domSegments) && void 0 !== Pw ? Pw : []).map((ww => ({
          list: "domSegments",
          value: ww
        })))]
      }(ww), Pw).map((ww => {
        let {
          request: Pw
        } = ww;
        return Pw
      }))
    }
  },
  42448: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw
    });
    class Fw extends Error {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ww), this.status = Pw, this.storageCode = Uw
      }
    }
  },
  42421: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw,
      g: () => uw,
      k: () => jw,
      l: () => pw,
      o: () => Fw
    });
    const Fw = "/index/replay/timeline",
      Dw = 102400,
      uw = 100,
      jw = 64,
      pw = 32768
  },
  42414: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      f: () => ow,
      i: () => Dw,
      j: () => uw,
      k: () => Fw,
      l: () => jw
    });
    const Fw = "/index/replay/segment-upload-url",
      Dw = "/index/replay/manifest";
    const uw = 65536;

    function jw(ww) {
      return {
        count: Math.ceil(ww.segmentDurationMs / ww.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * ww.bitrate / 8 * (ww.partDurationMs / 1e3)) + 32768
      }
    }
    const pw = 24576,
      ow = (Math.ceil(pw / 3), 432e5)
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);