export const id = 336;
export const ids = [336];
export const modules = {
  42748: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => yk
    });
    var rk = jk(7327);
    const Yk = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function Qk(kk) {
      return new Promise(((Rk, jk) => {
        kk.onsuccess = () => {
          Rk(kk.result)
        }, kk.onerror = () => {
          jk(kk.error)
        }
      }))
    }

    function wk(kk) {
      return new Promise(((Rk, jk) => {
        kk.oncomplete = () => {
          Rk()
        }, kk.onerror = () => {
          jk(kk.error)
        }, kk.onabort = () => {
          var Rk;
          jk(null !== (Rk = kk.error) && void 0 !== Rk ? Rk : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function Tk(kk) {
      return IDBKeyRange.bound([kk], [kk, []])
    }

    function ck(kk, Rk) {
      return IDBKeyRange.bound([kk, Rk], [kk, Rk, []])
    }
    class yk {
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
      putRecording(kk) {
        this.write(["recordings"], (Rk => {
          Rk.objectStore("recordings").put(kk)
        }))
      }
      putVideoSequence(kk, Rk, jk) {
        this.write(["recordings", "videoSequences"], (rk => {
          rk.objectStore("recordings").put(kk), rk.objectStore("videoSequences").put({
            recordingId: kk.recordingId,
            segmentId: Rk,
            sequence: jk
          })
        }))
      }
      appendVideo(kk, Rk) {
        this.write(["videoHeaders", "videoChunks"], (jk => {
          jk.objectStore("videoHeaders").put(kk);
          const rk = jk.objectStore("videoChunks");
          for (const kk of Rk) rk.put(kk)
        }))
      }
      putVideoProgress(kk, Rk) {
        this.write(["videoProgress", "videoChunks"], (jk => {
          if (jk.objectStore("videoProgress").put(kk), Rk > 0) {
            const {
              recordingId: rk,
              segmentId: Yk
            } = kk;
            jk.objectStore("videoChunks").delete(IDBKeyRange.bound([rk, Yk, 0], [rk, Yk, Rk], !1, !0))
          }
        }))
      }
      removeVideoChunks(kk, Rk) {
        this.write(["videoChunks"], (jk => {
          jk.objectStore("videoChunks").delete(ck(kk, Rk))
        }))
      }
      removeVideo(kk, Rk) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (jk => {
          jk.objectStore("videoHeaders").delete([kk, Rk]), jk.objectStore("videoChunks").delete(ck(kk, Rk)), jk.objectStore("videoSequences").delete([kk, Rk]), jk.objectStore("videoProgress").delete([kk, Rk])
        }))
      }
      putTelemetry(kk) {
        this.write(["telemetry"], (Rk => {
          Rk.objectStore("telemetry").put(kk)
        }))
      }
      removeTelemetry(kk, Rk) {
        this.write(["telemetry"], (jk => {
          jk.objectStore("telemetry").delete([kk, Rk])
        }))
      }
      putDom(kk) {
        this.write(["dom"], (Rk => {
          Rk.objectStore("dom").put(kk)
        }))
      }
      queueDom(kk, Rk, jk) {
        this.write(["recordings", "dom", "domTail"], (rk => {
          rk.objectStore("recordings").put(kk), rk.objectStore("dom").put(Rk), rk.objectStore("domTail").delete(ck(Rk.recordingId, jk))
        }), (rk => {
          console.warn(`Session replay couldn't journal page recording chunk ${Rk.sequence}; a closing tab may lose it.`, rk), this.write(["recordings", "domTail"], (rk => {
            rk.objectStore("recordings").put(kk), rk.objectStore("domTail").delete(ck(Rk.recordingId, jk))
          }))
        }))
      }
      putDomTail(kk) {
        this.tailRecordings.add(kk.recordingId), this.write(["domTail"], (Rk => {
          Rk.objectStore("domTail").put(kk)
        }))
      }
      removeDomTail(kk, Rk) {
        this.write(["domTail"], (jk => {
          jk.objectStore("domTail").delete(ck(kk, Rk))
        }))
      }
      removeDom(kk, Rk) {
        this.write(["dom"], (jk => {
          jk.objectStore("dom").delete([kk, Rk])
        }))
      }
      putTimeline(kk) {
        this.write(["timeline"], (Rk => {
          Rk.objectStore("timeline").put(kk)
        }))
      }
      removeTimeline(kk, Rk) {
        0 !== Rk.length && this.write(["timeline"], (jk => {
          const rk = jk.objectStore("timeline");
          for (const Yk of Rk) rk.delete([kk, Yk])
        }))
      }
      async listRecordings() {
        const kk = await this.open();
        return await Qk(kk.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(kk) {
        const Rk = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          jk = Tk(kk.recordingId),
          rk = kk => Qk(Rk.objectStore(kk).getAll(jk)),
          [Yk, wk, ck, yk, Uk, Ak, Ck, Ek] = await Promise.all([rk("videoHeaders"), rk("videoChunks"), rk("videoSequences"), rk("videoProgress"), rk("telemetry"), rk("dom"), rk("domTail"), rk("timeline")]);
        return {
          recording: kk,
          telemetry: Uk,
          dom: Ak,
          domTails: Ck,
          timeline: Ek,
          video: Yk.map((kk => {
            var Rk, jk, rk;
            return {
              header: kk,
              sequence: null !== (Rk = null === (jk = ck.find((Rk => Rk.segmentId === kk.segmentId))) || void 0 === jk ? void 0 : jk.sequence) && void 0 !== Rk ? Rk : null,
              progress: null !== (rk = yk.find((Rk => Rk.segmentId === kk.segmentId))) && void 0 !== rk ? rk : null,
              chunks: wk.filter((Rk => Rk.segmentId === kk.segmentId))
            }
          }))
        }
      }
      async deleteRecording(kk) {
        const Rk = (await this.open()).transaction([...Yk], "readwrite");
        Rk.objectStore("recordings").delete(kk);
        for (const jk of Yk.slice(1)) Rk.objectStore(jk).delete(Tk(kk));
        await wk(Rk)
      }
      async forgetSent(kk, Rk) {
        const jk = (await this.open()).transaction([...Yk], "readwrite"),
          {
            recordingId: rk
          } = kk;
        jk.objectStore("recordings").put(kk);
        for (const Yk of Rk.videoSegmentIds) jk.objectStore("videoHeaders").delete([rk, Yk]), jk.objectStore("videoChunks").delete(ck(rk, Yk)), jk.objectStore("videoSequences").delete([rk, Yk]), jk.objectStore("videoProgress").delete([rk, Yk]);
        for (const Yk of Rk.telemetrySequences) jk.objectStore("telemetry").delete([rk, Yk]);
        for (const Yk of Rk.domSequences) jk.objectStore("dom").delete([rk, Yk]);
        for (const Yk of Rk.domTailChunks) jk.objectStore("domTail").delete(ck(rk, Yk));
        for (const Yk of Rk.timelineUuids) jk.objectStore("timeline").delete([rk, Yk]);
        await wk(jk)
      }
      write(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kk => {
          this.fail(kk)
        };
        if (this.failed) return;
        const rk = rk => {
          try {
            var Yk;
            const Qk = rk.transaction(kk, "readwrite");
            Rk(Qk), null === (Yk = Qk.commit) || void 0 === Yk || Yk.call(Qk), wk(Qk).catch(jk)
          } catch (Qk) {
            jk(Qk)
          }
        };
        null === this.db ? this.open().then(rk, (kk => {
          this.fail(kk)
        })) : rk(this.db)
      }
      fail(kk) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", kk), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const kk = kk => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", kk)
        };
        try {
          const Rk = this.db.transaction(["domTail"], "readwrite");
          for (const kk of this.tailRecordings) Rk.objectStore("domTail").delete(Tk(kk));
          wk(Rk).catch(kk)
        } catch (Rk) {
          kk(Rk)
        }
      }
      open() {
        return this.opening ??= new Promise(((kk, Rk) => {
          const jk = indexedDB.open(rk.l, 5);
          jk.onupgradeneeded = kk => {
            const Rk = jk.result;
            kk.oldVersion < 1 && (Rk.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), Rk.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), Rk.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), Rk.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), Rk.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), kk.oldVersion < 2 && Rk.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), kk.oldVersion < 3 && Rk.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), kk.oldVersion < 4 && Rk.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), Rk.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let Yk = !1;
          jk.onblocked = () => {
            Yk = !0, Rk(new Error("An older tab holds the upload journal at an earlier version"))
          }, jk.onsuccess = () => {
            Yk ? jk.result.close() : (this.db = jk.result, this.db.onversionchange = () => {
              var kk;
              this.dropTails(), null === (kk = this.db) || void 0 === kk || kk.close(), this.db = null, this.opening = null
            }, kk(jk.result))
          }, jk.onerror = () => {
            Rk(jk.error)
          }
        })), this.opening
      }
    }
  },
  42707: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck,
      f: () => Qk,
      h: () => Tk
    });
    var rk = jk(42689);
    const Yk = new TextEncoder;

    function Qk(kk, Rk) {
      return new Blob([Yk.encode(`${JSON.stringify(kk)}\n`), Rk], {
        type: "text/plain"
      })
    }
    class wk {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = kk, this.relay = Rk, this.nowMs = jk, this.refused = !1, this.skipUntilMs = 0
      }
      async send(kk, Rk, jk, Yk, wk) {
        if (this.goesDirect(Rk, jk)) return null;
        const Tk = Qk({
            token: this.token,
            contentType: jk,
            target: kk
          }, Rk),
          ck = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Tk,
            signal: Yk
          };
        let yk;
        try {
          const kk = Rk.byteLength <= rk.e ? await rk.h.fetch(this.relay.url, ck, Tk.size, jk) : await fetch(this.relay.url, ck);
          if (!kk.ok) throw new Error(`HTTP ${kk.status}`);
          if (yk = await kk.json(), "refused" !== yk.outcome && ("forwarded" !== yk.outcome || !Number.isInteger(yk.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(yk)}`)
        } catch (Uk) {
          if (!0 === (null === wk || void 0 === wk ? void 0 : wk.aborted)) throw Uk;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Uk), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === yk.outcome ? (console.info(`Session replay's part joiner refused to relay (${yk.reason}); uploading straight to storage.`), this.refused = !0, null) : yk.status
      }
      beacon(kk, Rk, jk, rk) {
        if (this.goesDirect(Rk, jk)) return null;
        const Yk = Qk({
          token: this.token,
          contentType: jk,
          target: kk
        }, Rk);
        return rk.sendUploadBeacon(this.relay.url, Yk, Yk.size)
      }
      goesDirect(kk, Rk) {
        return this.refused || this.nowMs() < this.skipUntilMs || kk.byteLength > this.relay.maxBytes || "video/mp4" === Rk
      }
    }

    function Tk(kk) {
      return void 0 === (null === kk || void 0 === kk ? void 0 : kk.relay) ? null : new wk(kk.token, kk.relay)
    }
    class ck {
      constructor() {
        this.relays = new Map
      }
      for (kk) {
        let Rk = this.relays.get(kk.recordingId);
        return void 0 === Rk && (Rk = Tk(kk.partJoiner), this.relays.set(kk.recordingId, Rk)), Rk
      }
    }
  },
  42723: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Gk,
      c: () => Ek,
      g: () => ck
    });
    var rk = jk(42689),
      Yk = jk(1556),
      Qk = jk(42714);
    const wk = 1024;

    function Tk(kk) {
      return 6e4 + Math.ceil(kk / 16384 * 1e3)
    }

    function ck(kk, Rk, jk) {
      const Yk = new FormData;
      let Qk = Rk.byteLength + wk;
      for (const [wk, Tk] of Object.entries(kk.fields)) Yk.append(wk, Tk), Qk += (0, rk.j)(wk) + (0, rk.j)(Tk);
      return Yk.append("file", new Blob([Rk], {
        type: jk
      })), {
        form: Yk,
        byteLength: Qk
      }
    }

    function yk(kk, Rk, jk) {
      return new Qk.b(`Segment ${kk} failed with ${Rk}${null===jk?"":` (${jk})`}`, Rk, jk)
    }

    function Uk(kk) {
      if (kk < 200 || kk > 299) throw yk("POST", kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Ak(kk, Rk) {
      if ((kk < 200 || kk > 299) && (!Rk || 412 !== kk)) throw yk("PUT", kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function Ck(kk) {
      var Rk, jk;
      if (kk.ok) return null;
      let rk;
      try {
        rk = await kk.text()
      } catch (Yk) {
        return console.warn("Session replay couldn't read storage's error answer", Yk), null
      }
      return null !== (Rk = null === (jk = /<Code>([^<]+)<\/Code>/.exec(rk)) || void 0 === jk ? void 0 : jk[1]) && void 0 !== Rk ? Rk : null
    }
    class Ek {
      constructor(kk) {
        var Rk;
        let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = kk, this.deadline = void 0, this.relay = void 0, this.deadline = jk.deadline, this.relay = null !== (Rk = jk.relay) && void 0 !== Rk ? Rk : null
      }
      requestPutUrl(kk) {
        return this.presign(kk)
      }
      requestPostTargets(kk) {
        return this.presign(kk)
      }
      async presign(kk) {
        const Rk = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(kk),
          signal: this.signal(6e4)
        });
        if (!Rk.ok) throw new Qk.b(`Segment presign failed with ${Rk.status}`, Rk.status);
        return await Rk.json()
      }
      async put(kk, Rk, jk, Yk) {
        const Qk = await this.sendThroughRelay({
          method: "PUT",
          url: kk,
          ifNoneMatch: Yk
        }, Rk, jk);
        if (null !== Qk) return void Ak(Qk, Yk);
        const wk = {
            method: "PUT",
            headers: {
              "Content-Type": jk,
              ...Yk ? {
                "If-None-Match": "*"
              } : {}
            },
            body: Rk,
            signal: this.signal(Tk(Rk.byteLength))
          },
          ck = Rk.byteLength <= rk.e ? await rk.h.fetch(kk, wk, Rk.byteLength, jk) : await fetch(kk, wk);
        Ak(ck.status, Yk, await Ck(ck))
      }
      async post(kk, Rk, jk) {
        const Yk = await this.sendThroughRelay({
          method: "POST",
          url: kk.url,
          fields: kk.fields
        }, Rk, jk);
        if (null !== Yk) return void Uk(Yk);
        const {
          form: Qk,
          byteLength: wk
        } = ck(kk, Rk, jk), yk = {
          method: "POST",
          body: Qk,
          signal: this.signal(Tk(wk))
        }, Ak = wk <= rk.e ? await rk.h.fetch(kk.url, yk, wk, jk) : await fetch(kk.url, yk);
        Uk(Ak.status, await Ck(Ak))
      }
      async sendThroughRelay(kk, Rk, jk) {
        return null === this.relay ? null : await this.relay.send(kk, Rk, jk, this.signal(Tk(Rk.byteLength)), this.deadline)
      }
      signal(kk) {
        const Rk = (0, Yk.v)(kk);
        return void 0 === this.deadline ? Rk : (0, Yk.n)([this.deadline, Rk])
      }
    }
    class Gk {
      async requestPutUrl(kk) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(kk) {
        return {
          targets: Array.from({
            length: kk.parts.count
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
  42653: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk
    });
    var rk = jk(41346),
      Yk = jk.n(rk);

    function Qk() {
      return Yk()('(()=>{var kk={13:(kk,Rk,jk)=>{function rk(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Yk(kk){return kk instanceof Uint8Array&&(!rk()||!Buffer.isBuffer(kk))}function Qk(kk){return kk instanceof ArrayBuffer}function wk(kk){return!!rk()&&Buffer.isBuffer(kk)}var Tk=jk(21).e,ck=jk(26).d,yk="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";Rk.b=function(kk){if(!Yk(kk)&&!Qk(kk)&&!wk(kk))throw new TypeError(yk);var Rk=!1,jk=!1;Yk(kk)?Rk=!0:Qk(kk)&&(jk=!0,kk=new Uint8Array(kk));var rk,Tk,Uk,Ak=new ck(kk),Ck=Ak.maxCompressedLength();if(Rk?(rk=new Uint8Array(Ck),Uk=Ak.compressToBuffer(rk)):jk?(rk=new ArrayBuffer(Ck),Tk=new Uint8Array(rk),Uk=Ak.compressToBuffer(Tk)):(rk=Buffer.alloc(Ck),Uk=Ak.compressToBuffer(rk)),!rk.slice){var Ek=new Uint8Array(Array.prototype.slice.call(rk,0,Uk));if(Rk)return Ek;if(jk)return Ek.buffer;throw new Error("Not implemented")}return rk.slice(0,Uk)}},26:(kk,Rk)=>{var jk=new Array(15);function rk(kk,Rk){return 506832829*kk>>>Rk}function Yk(kk,Rk){return kk[Rk]+(kk[Rk+1]<<8)+(kk[Rk+2]<<16)+(kk[Rk+3]<<24)}function Qk(kk,Rk,jk){return kk[Rk]===kk[jk]&&kk[Rk+1]===kk[jk+1]&&kk[Rk+2]===kk[jk+2]&&kk[Rk+3]===kk[jk+3]}function wk(kk,Rk,jk,rk,Yk){return jk<=60?(rk[Yk]=jk-1<<2,Yk+=1):jk<256?(rk[Yk]=240,rk[Yk+1]=jk-1,Yk+=2):(rk[Yk]=244,rk[Yk+1]=jk-1&255,rk[Yk+2]=jk-1>>>8,Yk+=3),function(kk,Rk,jk,rk,Yk){var Qk;for(Qk=0;Qk<Yk;Qk++)jk[rk+Qk]=kk[Rk+Qk]}(kk,Rk,rk,Yk,jk),Yk+jk}function Tk(kk,Rk,jk,rk){return rk<12&&jk<2048?(kk[Rk]=1+(rk-4<<2)+(jk>>>8<<5),kk[Rk+1]=255&jk,Rk+2):(kk[Rk]=2+(rk-1<<2),kk[Rk+1]=255&jk,kk[Rk+2]=jk>>>8,Rk+3)}function ck(kk,Rk,jk,rk){for(;rk>=68;)Rk=Tk(kk,Rk,jk,64),rk-=64;return rk>64&&(Rk=Tk(kk,Rk,jk,60),rk-=60),Tk(kk,Rk,jk,rk)}function yk(kk,Rk,Tk,yk,Uk){for(var Ak=1;1<<Ak<=Tk&&Ak<=14;)Ak+=1;var Ck=32-(Ak-=1);"undefined"===typeof jk[Ak]&&(jk[Ak]=new Uint16Array(1<<Ak));var Ek,Gk=jk[Ak];for(Ek=0;Ek<Gk.length;Ek++)Gk[Ek]=0;var Lk,Dk,bk,Bk,Ik,dk,lk,Sk,qk,nk,Kk=Rk+Tk,ak=Rk,pk=Rk,zk=!0;if(Tk>=15)for(Lk=Kk-15,bk=rk(Yk(kk,Rk+=1),Ck);zk;){dk=32,Bk=Rk;do{if(Dk=bk,lk=dk>>>5,dk+=1,Bk=(Rk=Bk)+lk,Rk>Lk){zk=!1;break}bk=rk(Yk(kk,Bk),Ck),Ik=ak+Gk[Dk],Gk[Dk]=Rk-ak}while(!Qk(kk,Rk,Ik));if(!zk)break;Uk=wk(kk,pk,Rk-pk,yk,Uk);do{for(Sk=Rk,qk=4;Rk+qk<Kk&&kk[Rk+qk]===kk[Ik+qk];)qk+=1;if(Rk+=qk,Uk=ck(yk,Uk,Sk-Ik,qk),pk=Rk,Rk>=Lk){zk=!1;break}Gk[rk(Yk(kk,Rk-1),Ck)]=Rk-1-ak,Ik=ak+Gk[nk=rk(Yk(kk,Rk),Ck)],Gk[nk]=Rk-ak}while(Qk(kk,Rk,Ik));if(!zk)break;bk=rk(Yk(kk,Rk+=1),Ck)}return pk<Kk&&(Uk=wk(kk,pk,Kk-pk,yk,Uk)),Uk}function Uk(kk){this.array=kk}Uk.prototype.maxCompressedLength=function(){var kk=this.array.length;return 32+kk+Math.floor(kk/6)},Uk.prototype.compressToBuffer=function(kk){var Rk,jk=this.array,rk=jk.length,Yk=0,Qk=0;for(Qk=function(kk,Rk,jk){do{Rk[jk]=127&kk,(kk>>>=7)>0&&(Rk[jk]+=128),jk+=1}while(kk>0);return jk}(rk,kk,Qk);Yk<rk;)Qk=yk(jk,Yk,Rk=Math.min(rk-Yk,65536),kk,Qk),Yk+=Rk;return Qk},Rk.d=Uk},21:(kk,Rk)=>{var jk=[0,255,65535,16777215,4294967295];function rk(kk,Rk,jk,rk,Yk){var Qk;for(Qk=0;Qk<Yk;Qk++)jk[rk+Qk]=kk[Rk+Qk]}function Yk(kk,Rk,jk,rk){var Yk;for(Yk=0;Yk<rk;Yk++)kk[Rk+Yk]=kk[Rk-jk+Yk]}function Qk(kk){this.array=kk,this.pos=0}Qk.prototype.readUncompressedLength=function(){for(var kk,Rk,jk=0,rk=0;rk<32&&this.pos<this.array.length;){if(kk=this.array[this.pos],this.pos+=1,(Rk=127&kk)<<rk>>>rk!==Rk)return-1;if(jk|=Rk<<rk,kk<128)return jk;rk+=7}return-1},Qk.prototype.uncompressToBuffer=function(kk){for(var Rk,Qk,wk,Tk,ck=this.array,yk=ck.length,Uk=this.pos,Ak=0;Uk<ck.length;)if(Rk=ck[Uk],Uk+=1,0===(3&Rk)){if((Qk=1+(Rk>>>2))>60){if(Uk+3>=yk)return!1;wk=Qk-60,Qk=1+((Qk=ck[Uk]+(ck[Uk+1]<<8)+(ck[Uk+2]<<16)+(ck[Uk+3]<<24))&jk[wk]),Uk+=wk}if(Uk+Qk>yk)return!1;rk(ck,Uk,kk,Ak,Qk),Uk+=Qk,Ak+=Qk}else{switch(3&Rk){case 1:Qk=4+(Rk>>>2&7),Tk=ck[Uk]+(Rk>>>5<<8),Uk+=1;break;case 2:if(Uk+1>=yk)return!1;Qk=1+(Rk>>>2),Tk=ck[Uk]+(ck[Uk+1]<<8),Uk+=2;break;case 3:if(Uk+3>=yk)return!1;Qk=1+(Rk>>>2),Tk=ck[Uk]+(ck[Uk+1]<<8)+(ck[Uk+2]<<16)+(ck[Uk+3]<<24),Uk+=4}if(0===Tk||Tk>Ak)return!1;Yk(kk,Ak,Tk,Qk),Ak+=Qk}return!0},Rk.e=Qk}},Rk={};var jk=function jk(rk){var Yk=Rk[rk];if(void 0!==Yk)return Yk.exports;var Qk=Rk[rk]={exports:{}};return kk[rk](Qk,Qk.exports,jk),Qk.exports}(13);function rk(kk){const Rk=(new TextEncoder).encode(kk);return{bytes:(0,jk.b)(Rk),inflatedBytes:Rk.byteLength}}const Yk=self;self.onmessage=kk=>{const{id:Rk,text:jk}=kk.data,Qk={id:Rk,...rk(jk)};Yk.postMessage(Qk,[Qk.bytes.buffer])}})();', "Worker", void 0, jk.p + "replayDomChunk.worker.e91219f6.worker.js")
    }
    class wk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = kk, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(kk) {
        return new Promise(((Rk, jk) => {
          var rk;
          const Yk = null !== (rk = this.worker) && void 0 !== rk ? rk : this.start();
          if (null === Yk) return void jk(this.failure);
          const Qk = this.nextId++;
          this.waiting.set(Qk, {
            resolve: Rk,
            reject: jk
          });
          const wk = {
            id: Qk,
            text: kk
          };
          Yk.postMessage(wk), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Qk
        } catch (kk) {
          return this.broke(`didn't start: ${String(kk)}`), null
        }
        return this.worker.onmessage = kk => {
          const {
            id: Rk,
            bytes: jk,
            inflatedBytes: rk
          } = kk.data, Yk = this.waiting.get(Rk);
          this.waiting.delete(Rk), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Yk || void 0 === Yk || Yk.resolve({
            bytes: jk,
            inflatedBytes: rk
          })
        }, this.worker.onerror = kk => {
          this.broke(kk.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const kk = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - kk > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(kk) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${kk}`), this.fail(new Error(`page recording worker failed: ${kk}`))
      }
      fail(kk) {
        var Rk;
        this.failure ??= kk, this.stopWatchdog(), null === (Rk = this.worker) || void 0 === Rk || Rk.terminate(), this.worker = null;
        for (const {
            reject: jk
          }
          of this.waiting.values()) jk(kk);
        this.waiting.clear()
      }
    }
  },
  42631: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk
    });
    var rk = jk(42637);

    function Yk(kk) {
      const Rk = (new TextEncoder).encode(kk);
      return {
        bytes: (0, rk.b)(Rk),
        inflatedBytes: Rk.byteLength
      }
    }
  },
  42659: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk
    });
    const rk = 20;
    let Yk = Date.now() - performance.now();

    function Qk() {
      const kk = performance.now(),
        Rk = Date.now();
      return Math.abs(Rk - (kk + Yk)) > rk && (Yk = Rk - kk), kk + Yk
    }
  },
  42668: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(42673),
      Yk = jk(42681),
      Qk = jk(1543);

    function wk() {
      return {
        segmentUploadUrl: `${Qk.clientSideServerUrls.indexUrl}${rk.k}`,
        manifestUrl: `${Qk.clientSideServerUrls.indexUrl}${rk.f}`,
        timeline: {
          url: `${Qk.clientSideServerUrls.indexUrl}${Yk.o}`,
          maxEvents: Yk.d,
          maxBodyBytes: Yk.c
        }
      }
    }
  },
  42689: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk,
      h: () => wk,
      j: () => Qk
    });
    var rk = jk(2268);
    const Yk = 32768;

    function Qk(kk) {
      return (new TextEncoder).encode(kk).byteLength
    }
    const wk = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(kk, Rk, jk, Yk, Qk) {
        if (this.inFlightBytes + jk > 49152) return await fetch(kk, Rk);
        this.inFlightBytes += jk, this.countLabel(Yk, 1), null === Qk || void 0 === Qk || Qk(!0);
        const wk = () => {
          this.inFlightBytes -= jk, this.countLabel(Yk, -1)
        };
        let Tk;
        try {
          Tk = await fetch(kk, {
            ...Rk,
            keepalive: !0
          })
        } catch (yk) {
          var ck;
          if (wk(), null !== (ck = Rk.signal) && void 0 !== ck && ck.aborted || (0, rk.b)()) throw yk;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", yk), null === Qk || void 0 === Qk || Qk(!1), await fetch(kk, Rk)
        }
        return wk(), Tk
      }
      isInFlight(kk) {
        var Rk;
        return (null !== (Rk = this.inFlightLabels.get(kk)) && void 0 !== Rk ? Rk : 0) > 0
      }
      sendBeacon(kk, Rk) {
        const jk = Qk(Rk);
        return !(this.inFlightBytes + jk > 57344) && this.beaconSent(navigator.sendBeacon(kk, new Blob([Rk], {
          type: "text/plain"
        })), jk)
      }
      sendUploadBeacon(kk, Rk, jk) {
        return !(this.inFlightBytes + jk > 40960) && this.beaconSent(navigator.sendBeacon(kk, Rk), jk)
      }
      countLabel(kk, Rk) {
        var jk;
        void 0 !== kk && this.inFlightLabels.set(kk, (null !== (jk = this.inFlightLabels.get(kk)) && void 0 !== jk ? jk : 0) + Rk)
      }
      beaconSent(kk, Rk) {
        return kk && (this.inFlightBytes += Rk, setTimeout((() => {
          this.inFlightBytes -= Rk
        }), 1e4)), kk
      }
    }
  },
  42696: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(42689),
      Yk = jk(1556);
    const Qk = 6e4;
    async function wk(kk, Rk) {
      const jk = JSON.stringify(Rk);
      try {
        const Rk = await rk.h.fetch(kk, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: jk,
          signal: (0, Yk.v)(Qk)
        }, (0, rk.j)(jk));
        return await async function(kk) {
          if (!kk.ok) return 413 === kk.status ? "refused" : "retryLater";
          const Rk = await kk.json();
          return "rejected" in Rk ? (console.warn(`Session replay manifest refused: ${Rk.reason}`), Rk.retryable ? "retryLater" : "refused") : "uploaded"
        }(Rk)
      } catch (wk) {
        return console.warn("Session replay manifest upload failed.", wk), "retryLater"
      }
    }
  },
  42699: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      f: () => ck
    });
    var rk = jk(42689);
    const Yk = 16384,
      Qk = 100,
      wk = (0, rk.j)(',"domSegments":[]');

    function Tk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yk;
      const {
        domSegments: Tk,
        ...ck
      } = kk.manifest, yk = () => ({
        ...kk,
        manifest: {
          ...ck,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Uk = (0, rk.j)(JSON.stringify(yk())), Ak = [];
      let Ck = {
          request: yk(),
          items: []
        },
        Ek = Uk;
      const Gk = (kk, Rk) => {
          var jk;
          return "domSegments" === Rk ? null !== (jk = kk.manifest.domSegments) && void 0 !== jk ? jk : [] : "creatorGrants" === Rk ? kk.creatorGrants : kk.manifest[Rk]
        },
        Lk = (kk, Rk, jk) => jk + (kk.length > 0 ? 1 : "domSegments" === Rk.list ? wk : 0);
      for (const Yk of Rk) {
        const kk = (0, rk.j)(JSON.stringify(Yk.value));
        let Rk = Gk(Ck.request, Yk.list);
        Ck.items.length > 0 && (Ek + Lk(Rk, Yk, kk) > jk || Rk.length >= Qk) && (Ak.push(Ck), Ck = {
          request: yk(),
          items: []
        }, Ek = Uk, Rk = Gk(Ck.request, Yk.list)), Ek += Lk(Rk, Yk, kk), "domSegments" === Yk.list && (Ck.request.manifest.domSegments = Rk), Rk.push(Yk.value), Ck.items.push(Yk)
      }
      return Ak.push(Ck), Ak
    }

    function ck(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk;
      return Tk(kk, function(kk) {
        var Rk;
        return [...kk.creatorGrants.map((kk => ({
          list: "creatorGrants",
          value: kk
        }))), ...kk.manifest.games.map((kk => ({
          list: "games",
          value: kk
        }))), ...kk.manifest.videoSegments.map((kk => ({
          list: "videoSegments",
          value: kk
        }))), ...kk.manifest.telemetrySegments.map((kk => ({
          list: "telemetrySegments",
          value: kk
        }))), ...(null !== (Rk = kk.manifest.domSegments) && void 0 !== Rk ? Rk : []).map((kk => ({
          list: "domSegments",
          value: kk
        })))]
      }(kk), Rk).map((kk => {
        let {
          request: Rk
        } = kk;
        return Rk
      }))
    }
  },
  42714: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk
    });
    class rk extends Error {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(kk), this.status = Rk, this.storageCode = jk
      }
    }
  },
  42681: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk,
      d: () => Qk,
      h: () => wk,
      l: () => Tk,
      o: () => rk
    });
    const rk = "/index/replay/timeline",
      Yk = 102400,
      Qk = 100,
      wk = 64,
      Tk = 32768
  },
  42673: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      d: () => ck,
      f: () => Yk,
      i: () => Qk,
      k: () => rk,
      m: () => wk
    });
    const rk = "/index/replay/segment-upload-url",
      Yk = "/index/replay/manifest";
    const Qk = 65536;

    function wk(kk) {
      return {
        count: Math.ceil(kk.segmentDurationMs / kk.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * kk.bitrate / 8 * (kk.partDurationMs / 1e3)) + 32768
      }
    }
    const Tk = 24576,
      ck = (Math.ceil(Tk / 3), 432e5)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);