export const id = 334;
export const ids = [334];
export const modules = {
  43564: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Vk
    });
    var Xk = Ck(8004);
    const Sk = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function Tk(kk) {
      return new Promise(((ek, Ck) => {
        kk.onsuccess = () => {
          ek(kk.result)
        }, kk.onerror = () => {
          Ck(kk.error)
        }
      }))
    }

    function wk(kk) {
      return new Promise(((ek, Ck) => {
        kk.oncomplete = () => {
          ek()
        }, kk.onerror = () => {
          Ck(kk.error)
        }, kk.onabort = () => {
          var ek;
          Ck(null !== (ek = kk.error) && void 0 !== ek ? ek : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function ik(kk) {
      return IDBKeyRange.bound([kk], [kk, []])
    }

    function Gk(kk, ek) {
      return IDBKeyRange.bound([kk, ek], [kk, ek, []])
    }
    class Vk {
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
        this.write(["recordings"], (ek => {
          ek.objectStore("recordings").put(kk)
        }))
      }
      putVideoSequence(kk, ek, Ck) {
        this.write(["recordings", "videoSequences"], (Xk => {
          Xk.objectStore("recordings").put(kk), Xk.objectStore("videoSequences").put({
            recordingId: kk.recordingId,
            segmentId: ek,
            sequence: Ck
          })
        }))
      }
      appendVideo(kk, ek) {
        this.write(["videoHeaders", "videoChunks"], (Ck => {
          Ck.objectStore("videoHeaders").put(kk);
          const Xk = Ck.objectStore("videoChunks");
          for (const kk of ek) Xk.put(kk)
        }))
      }
      putVideoProgress(kk, ek) {
        this.write(["videoProgress", "videoChunks"], (Ck => {
          if (Ck.objectStore("videoProgress").put(kk), ek > 0) {
            const {
              recordingId: Xk,
              segmentId: Sk
            } = kk;
            Ck.objectStore("videoChunks").delete(IDBKeyRange.bound([Xk, Sk, 0], [Xk, Sk, ek], !1, !0))
          }
        }))
      }
      removeVideoChunks(kk, ek) {
        this.write(["videoChunks"], (Ck => {
          Ck.objectStore("videoChunks").delete(Gk(kk, ek))
        }))
      }
      removeVideo(kk, ek) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Ck => {
          Ck.objectStore("videoHeaders").delete([kk, ek]), Ck.objectStore("videoChunks").delete(Gk(kk, ek)), Ck.objectStore("videoSequences").delete([kk, ek]), Ck.objectStore("videoProgress").delete([kk, ek])
        }))
      }
      putTelemetry(kk) {
        this.write(["telemetry"], (ek => {
          ek.objectStore("telemetry").put(kk)
        }))
      }
      removeTelemetry(kk, ek) {
        this.write(["telemetry"], (Ck => {
          Ck.objectStore("telemetry").delete([kk, ek])
        }))
      }
      putDom(kk) {
        this.write(["dom"], (ek => {
          ek.objectStore("dom").put(kk)
        }))
      }
      queueDom(kk, ek, Ck) {
        this.write(["recordings", "dom", "domTail"], (Xk => {
          Xk.objectStore("recordings").put(kk), Xk.objectStore("dom").put(ek), Xk.objectStore("domTail").delete(Gk(ek.recordingId, Ck))
        }), (Xk => {
          console.warn(`Session replay couldn't journal page recording chunk ${ek.sequence}; a closing tab may lose it.`, Xk), this.write(["recordings", "domTail"], (Xk => {
            Xk.objectStore("recordings").put(kk), Xk.objectStore("domTail").delete(Gk(ek.recordingId, Ck))
          }))
        }))
      }
      putDomTail(kk) {
        this.tailRecordings.add(kk.recordingId), this.write(["domTail"], (ek => {
          ek.objectStore("domTail").put(kk)
        }))
      }
      removeDomTail(kk, ek) {
        this.write(["domTail"], (Ck => {
          Ck.objectStore("domTail").delete(Gk(kk, ek))
        }))
      }
      removeDom(kk, ek) {
        this.write(["dom"], (Ck => {
          Ck.objectStore("dom").delete([kk, ek])
        }))
      }
      putTimeline(kk) {
        this.write(["timeline"], (ek => {
          ek.objectStore("timeline").put(kk)
        }))
      }
      removeTimeline(kk, ek) {
        0 !== ek.length && this.write(["timeline"], (Ck => {
          const Xk = Ck.objectStore("timeline");
          for (const Sk of ek) Xk.delete([kk, Sk])
        }))
      }
      async listRecordings() {
        const kk = await this.open();
        return await Tk(kk.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(kk) {
        const ek = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          Ck = ik(kk.recordingId),
          Xk = kk => Tk(ek.objectStore(kk).getAll(Ck)),
          [Sk, wk, Gk, Vk, Yk, dk, uk, Kk] = await Promise.all([Xk("videoHeaders"), Xk("videoChunks"), Xk("videoSequences"), Xk("videoProgress"), Xk("telemetry"), Xk("dom"), Xk("domTail"), Xk("timeline")]);
        return {
          recording: kk,
          telemetry: Yk,
          dom: dk,
          domTails: uk,
          timeline: Kk,
          video: Sk.map((kk => {
            var ek, Ck, Xk;
            return {
              header: kk,
              sequence: null !== (ek = null === (Ck = Gk.find((ek => ek.segmentId === kk.segmentId))) || void 0 === Ck ? void 0 : Ck.sequence) && void 0 !== ek ? ek : null,
              progress: null !== (Xk = Vk.find((ek => ek.segmentId === kk.segmentId))) && void 0 !== Xk ? Xk : null,
              chunks: wk.filter((ek => ek.segmentId === kk.segmentId))
            }
          }))
        }
      }
      async deleteRecording(kk) {
        const ek = (await this.open()).transaction([...Sk], "readwrite");
        ek.objectStore("recordings").delete(kk);
        for (const Ck of Sk.slice(1)) ek.objectStore(Ck).delete(ik(kk));
        await wk(ek)
      }
      async forgetSent(kk, ek) {
        const Ck = (await this.open()).transaction([...Sk], "readwrite"),
          {
            recordingId: Xk
          } = kk;
        Ck.objectStore("recordings").put(kk);
        for (const Sk of ek.videoSegmentIds) Ck.objectStore("videoHeaders").delete([Xk, Sk]), Ck.objectStore("videoChunks").delete(Gk(Xk, Sk)), Ck.objectStore("videoSequences").delete([Xk, Sk]), Ck.objectStore("videoProgress").delete([Xk, Sk]);
        for (const Sk of ek.telemetrySequences) Ck.objectStore("telemetry").delete([Xk, Sk]);
        for (const Sk of ek.domSequences) Ck.objectStore("dom").delete([Xk, Sk]);
        for (const Sk of ek.domTailChunks) Ck.objectStore("domTail").delete(Gk(Xk, Sk));
        for (const Sk of ek.timelineUuids) Ck.objectStore("timeline").delete([Xk, Sk]);
        await wk(Ck)
      }
      write(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kk => {
          this.fail(kk)
        };
        if (this.failed) return;
        const Xk = Xk => {
          try {
            var Sk;
            const Tk = Xk.transaction(kk, "readwrite");
            ek(Tk), null === (Sk = Tk.commit) || void 0 === Sk || Sk.call(Tk), wk(Tk).catch(Ck)
          } catch (Tk) {
            Ck(Tk)
          }
        };
        null === this.db ? this.open().then(Xk, (kk => {
          this.fail(kk)
        })) : Xk(this.db)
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
          const ek = this.db.transaction(["domTail"], "readwrite");
          for (const kk of this.tailRecordings) ek.objectStore("domTail").delete(ik(kk));
          wk(ek).catch(kk)
        } catch (ek) {
          kk(ek)
        }
      }
      open() {
        return this.opening ??= new Promise(((kk, ek) => {
          const Ck = indexedDB.open(Xk.m, 5);
          Ck.onupgradeneeded = kk => {
            const ek = Ck.result;
            kk.oldVersion < 1 && (ek.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), ek.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), ek.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), ek.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), ek.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), kk.oldVersion < 2 && ek.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), kk.oldVersion < 3 && ek.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), kk.oldVersion < 4 && ek.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), ek.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let Sk = !1;
          Ck.onblocked = () => {
            Sk = !0, ek(new Error("An older tab holds the upload journal at an earlier version"))
          }, Ck.onsuccess = () => {
            Sk ? Ck.result.close() : (this.db = Ck.result, this.db.onversionchange = () => {
              var kk;
              this.dropTails(), null === (kk = this.db) || void 0 === kk || kk.close(), this.db = null, this.opening = null
            }, kk(Ck.result))
          }, Ck.onerror = () => {
            ek(Ck.error)
          }
        })), this.opening
      }
    }
  },
  43525: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      i: () => Tk,
      j: () => ik
    });
    var Xk = Ck(43507);
    const Sk = new TextEncoder;

    function Tk(kk, ek) {
      return new Blob([Sk.encode(`${JSON.stringify(kk)}\n`), ek], {
        type: "text/plain"
      })
    }
    class wk {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = kk, this.relay = ek, this.nowMs = Ck, this.refused = !1, this.skipUntilMs = 0
      }
      async send(kk, ek, Ck, Sk, wk) {
        if (this.goesDirect(ek, Ck)) return null;
        const ik = Tk({
            token: this.token,
            contentType: Ck,
            target: kk
          }, ek),
          Gk = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: ik,
            signal: Sk
          };
        let Vk;
        try {
          const kk = ek.byteLength <= Xk.d ? await Xk.e.fetch(this.relay.url, Gk, ik.size, Ck) : await fetch(this.relay.url, Gk);
          if (!kk.ok) throw new Error(`HTTP ${kk.status}`);
          if (Vk = await kk.json(), "refused" !== Vk.outcome && ("forwarded" !== Vk.outcome || !Number.isInteger(Vk.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Vk)}`)
        } catch (Yk) {
          if (!0 === (null === wk || void 0 === wk ? void 0 : wk.aborted)) throw Yk;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Yk), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === Vk.outcome ? (console.info(`Session replay's part joiner refused to relay (${Vk.reason}); uploading straight to storage.`), this.refused = !0, null) : Vk.status
      }
      beacon(kk, ek, Ck, Xk) {
        if (this.goesDirect(ek, Ck)) return null;
        const Sk = Tk({
          token: this.token,
          contentType: Ck,
          target: kk
        }, ek);
        return Xk.sendUploadBeacon(this.relay.url, Sk, Sk.size)
      }
      goesDirect(kk, ek) {
        return this.refused || this.nowMs() < this.skipUntilMs || kk.byteLength > this.relay.maxBytes || "video/mp4" === ek
      }
    }

    function ik(kk) {
      return void 0 === (null === kk || void 0 === kk ? void 0 : kk.relay) ? null : new wk(kk.token, kk.relay)
    }
    class Gk {
      constructor() {
        this.relays = new Map
      }
      for (kk) {
        let ek = this.relays.get(kk.recordingId);
        return void 0 === ek && (ek = ik(kk.partJoiner), this.relays.set(kk.recordingId, ek)), ek
      }
    }
  },
  43536: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Qk,
      f: () => Kk,
      i: () => Gk
    });
    var Xk = Ck(43507),
      Sk = Ck(1541),
      Tk = Ck(43533);
    const wk = 1024;

    function ik(kk) {
      return 6e4 + Math.ceil(kk / 16384 * 1e3)
    }

    function Gk(kk, ek, Ck) {
      const Sk = new FormData;
      let Tk = ek.byteLength + wk;
      for (const [wk, ik] of Object.entries(kk.fields)) Sk.append(wk, ik), Tk += (0, Xk.i)(wk) + (0, Xk.i)(ik);
      return Sk.append("file", new Blob([ek], {
        type: Ck
      })), {
        form: Sk,
        byteLength: Tk
      }
    }

    function Vk(kk, ek, Ck) {
      return new Tk.b(`Segment ${kk} failed with ${ek}${null===Ck?"":` (${Ck})`}`, ek, Ck)
    }

    function Yk(kk) {
      if (kk < 200 || kk > 299) throw Vk("POST", kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function dk(kk, ek) {
      if ((kk < 200 || kk > 299) && (!ek || 412 !== kk)) throw Vk("PUT", kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function uk(kk) {
      var ek, Ck;
      if (kk.ok) return null;
      let Xk;
      try {
        Xk = await kk.text()
      } catch (Sk) {
        return console.warn("Session replay couldn't read storage's error answer", Sk), null
      }
      return null !== (ek = null === (Ck = /<Code>([^<]+)<\/Code>/.exec(Xk)) || void 0 === Ck ? void 0 : Ck[1]) && void 0 !== ek ? ek : null
    }
    class Kk {
      constructor(kk) {
        var ek;
        let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = kk, this.deadline = void 0, this.relay = void 0, this.deadline = Ck.deadline, this.relay = null !== (ek = Ck.relay) && void 0 !== ek ? ek : null
      }
      requestPutUrl(kk) {
        return this.presign(kk)
      }
      requestPostTargets(kk) {
        return this.presign(kk)
      }
      async presign(kk) {
        const ek = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(kk),
          signal: this.signal(6e4)
        });
        if (!ek.ok) throw new Tk.b(`Segment presign failed with ${ek.status}`, ek.status);
        return await ek.json()
      }
      async put(kk, ek, Ck, Sk) {
        const Tk = await this.sendThroughRelay({
          method: "PUT",
          url: kk,
          ifNoneMatch: Sk
        }, ek, Ck);
        if (null !== Tk) return void dk(Tk, Sk);
        const wk = {
            method: "PUT",
            headers: {
              "Content-Type": Ck,
              ...Sk ? {
                "If-None-Match": "*"
              } : {}
            },
            body: ek,
            signal: this.signal(ik(ek.byteLength))
          },
          Gk = ek.byteLength <= Xk.d ? await Xk.e.fetch(kk, wk, ek.byteLength, Ck) : await fetch(kk, wk);
        dk(Gk.status, Sk, await uk(Gk))
      }
      async post(kk, ek, Ck) {
        const Sk = await this.sendThroughRelay({
          method: "POST",
          url: kk.url,
          fields: kk.fields
        }, ek, Ck);
        if (null !== Sk) return void Yk(Sk);
        const {
          form: Tk,
          byteLength: wk
        } = Gk(kk, ek, Ck), Vk = {
          method: "POST",
          body: Tk,
          signal: this.signal(ik(wk))
        }, dk = wk <= Xk.d ? await Xk.e.fetch(kk.url, Vk, wk, Ck) : await fetch(kk.url, Vk);
        Yk(dk.status, await uk(dk))
      }
      async sendThroughRelay(kk, ek, Ck) {
        return null === this.relay ? null : await this.relay.send(kk, ek, Ck, this.signal(ik(ek.byteLength)), this.deadline)
      }
      signal(kk) {
        const ek = (0, Sk.z)(kk);
        return void 0 === this.deadline ? ek : (0, Sk.t)([this.deadline, ek])
      }
    }
    class Qk {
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
  43474: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk
    });
    var Xk = Ck(42245),
      Sk = Ck.n(Xk);

    function Tk() {
      return Sk()('(()=>{var kk={12:(kk,ek,Ck)=>{function Xk(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Sk(kk){return kk instanceof Uint8Array&&(!Xk()||!Buffer.isBuffer(kk))}function Tk(kk){return kk instanceof ArrayBuffer}function wk(kk){return!!Xk()&&Buffer.isBuffer(kk)}var ik=Ck(16).d,Gk=Ck(22).e,Vk="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";ek.c=function(kk){if(!Sk(kk)&&!Tk(kk)&&!wk(kk))throw new TypeError(Vk);var ek=!1,Ck=!1;Sk(kk)?ek=!0:Tk(kk)&&(Ck=!0,kk=new Uint8Array(kk));var Xk,ik,Yk,dk=new Gk(kk),uk=dk.maxCompressedLength();if(ek?(Xk=new Uint8Array(uk),Yk=dk.compressToBuffer(Xk)):Ck?(Xk=new ArrayBuffer(uk),ik=new Uint8Array(Xk),Yk=dk.compressToBuffer(ik)):(Xk=Buffer.alloc(uk),Yk=dk.compressToBuffer(Xk)),!Xk.slice){var Kk=new Uint8Array(Array.prototype.slice.call(Xk,0,Yk));if(ek)return Kk;if(Ck)return Kk.buffer;throw new Error("Not implemented")}return Xk.slice(0,Yk)}},22:(kk,ek)=>{var Ck=new Array(15);function Xk(kk,ek){return 506832829*kk>>>ek}function Sk(kk,ek){return kk[ek]+(kk[ek+1]<<8)+(kk[ek+2]<<16)+(kk[ek+3]<<24)}function Tk(kk,ek,Ck){return kk[ek]===kk[Ck]&&kk[ek+1]===kk[Ck+1]&&kk[ek+2]===kk[Ck+2]&&kk[ek+3]===kk[Ck+3]}function wk(kk,ek,Ck,Xk,Sk){return Ck<=60?(Xk[Sk]=Ck-1<<2,Sk+=1):Ck<256?(Xk[Sk]=240,Xk[Sk+1]=Ck-1,Sk+=2):(Xk[Sk]=244,Xk[Sk+1]=Ck-1&255,Xk[Sk+2]=Ck-1>>>8,Sk+=3),function(kk,ek,Ck,Xk,Sk){var Tk;for(Tk=0;Tk<Sk;Tk++)Ck[Xk+Tk]=kk[ek+Tk]}(kk,ek,Xk,Sk,Ck),Sk+Ck}function ik(kk,ek,Ck,Xk){return Xk<12&&Ck<2048?(kk[ek]=1+(Xk-4<<2)+(Ck>>>8<<5),kk[ek+1]=255&Ck,ek+2):(kk[ek]=2+(Xk-1<<2),kk[ek+1]=255&Ck,kk[ek+2]=Ck>>>8,ek+3)}function Gk(kk,ek,Ck,Xk){for(;Xk>=68;)ek=ik(kk,ek,Ck,64),Xk-=64;return Xk>64&&(ek=ik(kk,ek,Ck,60),Xk-=60),ik(kk,ek,Ck,Xk)}function Vk(kk,ek,ik,Vk,Yk){for(var dk=1;1<<dk<=ik&&dk<=14;)dk+=1;var uk=32-(dk-=1);"undefined"===typeof Ck[dk]&&(Ck[dk]=new Uint16Array(1<<dk));var Kk,Qk=Ck[dk];for(Kk=0;Kk<Qk.length;Kk++)Qk[Kk]=0;var Jk,Pk,xk,ck,Ak,yk,Uk,Rk,lk,pk,nk=ek+ik,fk=ek,Zk=ek,ak=!0;if(ik>=15)for(Jk=nk-15,xk=Xk(Sk(kk,ek+=1),uk);ak;){yk=32,ck=ek;do{if(Pk=xk,Uk=yk>>>5,yk+=1,ck=(ek=ck)+Uk,ek>Jk){ak=!1;break}xk=Xk(Sk(kk,ck),uk),Ak=fk+Qk[Pk],Qk[Pk]=ek-fk}while(!Tk(kk,ek,Ak));if(!ak)break;Yk=wk(kk,Zk,ek-Zk,Vk,Yk);do{for(Rk=ek,lk=4;ek+lk<nk&&kk[ek+lk]===kk[Ak+lk];)lk+=1;if(ek+=lk,Yk=Gk(Vk,Yk,Rk-Ak,lk),Zk=ek,ek>=Jk){ak=!1;break}Qk[Xk(Sk(kk,ek-1),uk)]=ek-1-fk,Ak=fk+Qk[pk=Xk(Sk(kk,ek),uk)],Qk[pk]=ek-fk}while(Tk(kk,ek,Ak));if(!ak)break;xk=Xk(Sk(kk,ek+=1),uk)}return Zk<nk&&(Yk=wk(kk,Zk,nk-Zk,Vk,Yk)),Yk}function Yk(kk){this.array=kk}Yk.prototype.maxCompressedLength=function(){var kk=this.array.length;return 32+kk+Math.floor(kk/6)},Yk.prototype.compressToBuffer=function(kk){var ek,Ck=this.array,Xk=Ck.length,Sk=0,Tk=0;for(Tk=function(kk,ek,Ck){do{ek[Ck]=127&kk,(kk>>>=7)>0&&(ek[Ck]+=128),Ck+=1}while(kk>0);return Ck}(Xk,kk,Tk);Sk<Xk;)Tk=Vk(Ck,Sk,ek=Math.min(Xk-Sk,65536),kk,Tk),Sk+=ek;return Tk},ek.e=Yk},16:(kk,ek)=>{var Ck=[0,255,65535,16777215,4294967295];function Xk(kk,ek,Ck,Xk,Sk){var Tk;for(Tk=0;Tk<Sk;Tk++)Ck[Xk+Tk]=kk[ek+Tk]}function Sk(kk,ek,Ck,Xk){var Sk;for(Sk=0;Sk<Xk;Sk++)kk[ek+Sk]=kk[ek-Ck+Sk]}function Tk(kk){this.array=kk,this.pos=0}Tk.prototype.readUncompressedLength=function(){for(var kk,ek,Ck=0,Xk=0;Xk<32&&this.pos<this.array.length;){if(kk=this.array[this.pos],this.pos+=1,(ek=127&kk)<<Xk>>>Xk!==ek)return-1;if(Ck|=ek<<Xk,kk<128)return Ck;Xk+=7}return-1},Tk.prototype.uncompressToBuffer=function(kk){for(var ek,Tk,wk,ik,Gk=this.array,Vk=Gk.length,Yk=this.pos,dk=0;Yk<Gk.length;)if(ek=Gk[Yk],Yk+=1,0===(3&ek)){if((Tk=1+(ek>>>2))>60){if(Yk+3>=Vk)return!1;wk=Tk-60,Tk=1+((Tk=Gk[Yk]+(Gk[Yk+1]<<8)+(Gk[Yk+2]<<16)+(Gk[Yk+3]<<24))&Ck[wk]),Yk+=wk}if(Yk+Tk>Vk)return!1;Xk(Gk,Yk,kk,dk,Tk),Yk+=Tk,dk+=Tk}else{switch(3&ek){case 1:Tk=4+(ek>>>2&7),ik=Gk[Yk]+(ek>>>5<<8),Yk+=1;break;case 2:if(Yk+1>=Vk)return!1;Tk=1+(ek>>>2),ik=Gk[Yk]+(Gk[Yk+1]<<8),Yk+=2;break;case 3:if(Yk+3>=Vk)return!1;Tk=1+(ek>>>2),ik=Gk[Yk]+(Gk[Yk+1]<<8)+(Gk[Yk+2]<<16)+(Gk[Yk+3]<<24),Yk+=4}if(0===ik||ik>dk)return!1;Sk(kk,dk,ik,Tk),dk+=Tk}return!0},ek.d=Tk}},ek={};var Ck=function Ck(Xk){var Sk=ek[Xk];if(void 0!==Sk)return Sk.exports;var Tk=ek[Xk]={exports:{}};return kk[Xk](Tk,Tk.exports,Ck),Tk.exports}(12);function Xk(kk){const ek=(new TextEncoder).encode(kk);return{bytes:(0,Ck.c)(ek),inflatedBytes:ek.byteLength}}const Sk=self;self.onmessage=kk=>{const{id:ek,text:Ck}=kk.data,Tk={id:ek,...Xk(Ck)};Sk.postMessage(Tk,[Tk.bytes.buffer])}})();', "Worker", void 0, Ck.p + "replayDomChunk.worker.417f2c8e.worker.js")
    }
    class wk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = kk, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(kk) {
        return new Promise(((ek, Ck) => {
          var Xk;
          const Sk = null !== (Xk = this.worker) && void 0 !== Xk ? Xk : this.start();
          if (null === Sk) return void Ck(this.failure);
          const Tk = this.nextId++;
          this.waiting.set(Tk, {
            resolve: ek,
            reject: Ck
          });
          const wk = {
            id: Tk,
            text: kk
          };
          Sk.postMessage(wk), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Tk
        } catch (kk) {
          return this.broke(`didn't start: ${String(kk)}`), null
        }
        return this.worker.onmessage = kk => {
          const {
            id: ek,
            bytes: Ck,
            inflatedBytes: Xk
          } = kk.data, Sk = this.waiting.get(ek);
          this.waiting.delete(ek), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Sk || void 0 === Sk || Sk.resolve({
            bytes: Ck,
            inflatedBytes: Xk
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
        var ek;
        this.failure ??= kk, this.stopWatchdog(), null === (ek = this.worker) || void 0 === ek || ek.terminate(), this.worker = null;
        for (const {
            reject: Ck
          }
          of this.waiting.values()) Ck(kk);
        this.waiting.clear()
      }
    }
  },
  43442: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    var Xk = Ck(43447);

    function Sk(kk) {
      const ek = (new TextEncoder).encode(kk);
      return {
        bytes: (0, Xk.d)(ek),
        inflatedBytes: ek.byteLength
      }
    }
  },
  43482: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk
    });
    const Xk = 20;
    let Sk = Date.now() - performance.now();

    function Tk() {
      const kk = performance.now(),
        ek = Date.now();
      return Math.abs(ek - (kk + Sk)) > Xk && (Sk = ek - kk), kk + Sk
    }
  },
  43487: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk
    });
    var Xk = Ck(43496),
      Sk = Ck(43501),
      Tk = Ck(1522);

    function wk() {
      return {
        segmentUploadUrl: `${Tk.clientSideServerUrls.indexUrl}${Xk.o}`,
        manifestUrl: `${Tk.clientSideServerUrls.indexUrl}${Xk.j}`,
        timeline: {
          url: `${Tk.clientSideServerUrls.indexUrl}${Sk.n}`,
          maxEvents: Sk.i,
          maxBodyBytes: Sk.e
        }
      }
    }
  },
  43507: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk,
      e: () => wk,
      i: () => Tk
    });
    var Xk = Ck(2344);
    const Sk = 32768;

    function Tk(kk) {
      return (new TextEncoder).encode(kk).byteLength
    }
    const wk = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(kk, ek, Ck, Sk, Tk) {
        if (this.inFlightBytes + Ck > 49152) return await fetch(kk, ek);
        this.inFlightBytes += Ck, this.countLabel(Sk, 1), null === Tk || void 0 === Tk || Tk(!0);
        const wk = () => {
          this.inFlightBytes -= Ck, this.countLabel(Sk, -1)
        };
        let ik;
        try {
          ik = await fetch(kk, {
            ...ek,
            keepalive: !0
          })
        } catch (Vk) {
          var Gk;
          if (wk(), null !== (Gk = ek.signal) && void 0 !== Gk && Gk.aborted || (0, Xk.e)()) throw Vk;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Vk), null === Tk || void 0 === Tk || Tk(!1), await fetch(kk, ek)
        }
        return wk(), ik
      }
      isInFlight(kk) {
        var ek;
        return (null !== (ek = this.inFlightLabels.get(kk)) && void 0 !== ek ? ek : 0) > 0
      }
      sendBeacon(kk, ek) {
        const Ck = Tk(ek);
        return !(this.inFlightBytes + Ck > 57344) && this.beaconSent(navigator.sendBeacon(kk, new Blob([ek], {
          type: "text/plain"
        })), Ck)
      }
      sendUploadBeacon(kk, ek, Ck) {
        return !(this.inFlightBytes + Ck > 40960) && this.beaconSent(navigator.sendBeacon(kk, ek), Ck)
      }
      countLabel(kk, ek) {
        var Ck;
        void 0 !== kk && this.inFlightLabels.set(kk, (null !== (Ck = this.inFlightLabels.get(kk)) && void 0 !== Ck ? Ck : 0) + ek)
      }
      beaconSent(kk, ek) {
        return kk && (this.inFlightBytes += ek, setTimeout((() => {
          this.inFlightBytes -= ek
        }), 1e4)), kk
      }
    }
  },
  43513: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk
    });
    var Xk = Ck(43507),
      Sk = Ck(1541);
    const Tk = 6e4;
    async function wk(kk, ek) {
      const Ck = JSON.stringify(ek);
      try {
        const ek = await Xk.e.fetch(kk, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: Ck,
          signal: (0, Sk.z)(Tk)
        }, (0, Xk.i)(Ck));
        return await async function(kk) {
          if (!kk.ok) return 413 === kk.status ? "refused" : "retryLater";
          const ek = await kk.json();
          return "rejected" in ek ? (console.warn(`Session replay manifest refused: ${ek.reason}`), ek.retryable ? "retryLater" : "refused") : "uploaded"
        }(ek)
      } catch (wk) {
        return console.warn("Session replay manifest upload failed.", wk), "retryLater"
      }
    }
  },
  43520: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      e: () => Gk
    });
    var Xk = Ck(43507);
    const Sk = 16384,
      Tk = 100,
      wk = (0, Xk.i)(',"domSegments":[]');

    function ik(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sk;
      const {
        domSegments: ik,
        ...Gk
      } = kk.manifest, Vk = () => ({
        ...kk,
        manifest: {
          ...Gk,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Yk = (0, Xk.i)(JSON.stringify(Vk())), dk = [];
      let uk = {
          request: Vk(),
          items: []
        },
        Kk = Yk;
      const Qk = (kk, ek) => {
          var Ck;
          return "domSegments" === ek ? null !== (Ck = kk.manifest.domSegments) && void 0 !== Ck ? Ck : [] : "creatorGrants" === ek ? kk.creatorGrants : kk.manifest[ek]
        },
        Jk = (kk, ek, Ck) => Ck + (kk.length > 0 ? 1 : "domSegments" === ek.list ? wk : 0);
      for (const Sk of ek) {
        const kk = (0, Xk.i)(JSON.stringify(Sk.value));
        let ek = Qk(uk.request, Sk.list);
        uk.items.length > 0 && (Kk + Jk(ek, Sk, kk) > Ck || ek.length >= Tk) && (dk.push(uk), uk = {
          request: Vk(),
          items: []
        }, Kk = Yk, ek = Qk(uk.request, Sk.list)), Kk += Jk(ek, Sk, kk), "domSegments" === Sk.list && (uk.request.manifest.domSegments = ek), ek.push(Sk.value), uk.items.push(Sk)
      }
      return dk.push(uk), dk
    }

    function Gk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sk;
      return ik(kk, function(kk) {
        var ek;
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
        }))), ...(null !== (ek = kk.manifest.domSegments) && void 0 !== ek ? ek : []).map((kk => ({
          list: "domSegments",
          value: kk
        })))]
      }(kk), ek).map((kk => {
        let {
          request: ek
        } = kk;
        return ek
      }))
    }
  },
  43533: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk
    });
    class Xk extends Error {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(kk), this.status = ek, this.storageCode = Ck
      }
    }
  },
  43501: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      i: () => Tk,
      j: () => wk,
      k: () => ik,
      n: () => Xk
    });
    const Xk = "/index/replay/timeline",
      Sk = 102400,
      Tk = 100,
      wk = 64,
      ik = 32768
  },
  43496: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      f: () => Gk,
      j: () => Sk,
      n: () => Tk,
      o: () => Xk,
      p: () => wk
    });
    const Xk = "/index/replay/segment-upload-url",
      Sk = "/index/replay/manifest";
    const Tk = 65536;

    function wk(kk) {
      return {
        count: Math.ceil(kk.segmentDurationMs / kk.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * kk.bitrate / 8 * (kk.partDurationMs / 1e3)) + 32768
      }
    }
    const ik = 24576,
      Gk = (Math.ceil(ik / 3), 432e5)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);