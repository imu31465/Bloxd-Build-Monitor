export const id = 316;
export const ids = [316];
export const modules = {
  43670: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => mb
    });
    var Yb = Qb(6334);
    const Vb = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function Hb(bb) {
      return new Promise(((Lb, Qb) => {
        bb.onsuccess = () => {
          Lb(bb.result)
        }, bb.onerror = () => {
          Qb(bb.error)
        }
      }))
    }

    function Sb(bb) {
      return new Promise(((Lb, Qb) => {
        bb.oncomplete = () => {
          Lb()
        }, bb.onerror = () => {
          Qb(bb.error)
        }, bb.onabort = () => {
          var Lb;
          Qb(null !== (Lb = bb.error) && void 0 !== Lb ? Lb : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function rb(bb) {
      return IDBKeyRange.bound([bb], [bb, []])
    }

    function fb(bb, Lb) {
      return IDBKeyRange.bound([bb, Lb], [bb, Lb, []])
    }
    class mb {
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
      putRecording(bb) {
        this.write(["recordings"], (Lb => {
          Lb.objectStore("recordings").put(bb)
        }))
      }
      putVideoSequence(bb, Lb, Qb) {
        this.write(["recordings", "videoSequences"], (Yb => {
          Yb.objectStore("recordings").put(bb), Yb.objectStore("videoSequences").put({
            recordingId: bb.recordingId,
            segmentId: Lb,
            sequence: Qb
          })
        }))
      }
      appendVideo(bb, Lb) {
        this.write(["videoHeaders", "videoChunks"], (Qb => {
          Qb.objectStore("videoHeaders").put(bb);
          const Yb = Qb.objectStore("videoChunks");
          for (const bb of Lb) Yb.put(bb)
        }))
      }
      putVideoProgress(bb, Lb) {
        this.write(["videoProgress", "videoChunks"], (Qb => {
          if (Qb.objectStore("videoProgress").put(bb), Lb > 0) {
            const {
              recordingId: Yb,
              segmentId: Vb
            } = bb;
            Qb.objectStore("videoChunks").delete(IDBKeyRange.bound([Yb, Vb, 0], [Yb, Vb, Lb], !1, !0))
          }
        }))
      }
      removeVideoChunks(bb, Lb) {
        this.write(["videoChunks"], (Qb => {
          Qb.objectStore("videoChunks").delete(fb(bb, Lb))
        }))
      }
      removeVideo(bb, Lb) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Qb => {
          Qb.objectStore("videoHeaders").delete([bb, Lb]), Qb.objectStore("videoChunks").delete(fb(bb, Lb)), Qb.objectStore("videoSequences").delete([bb, Lb]), Qb.objectStore("videoProgress").delete([bb, Lb])
        }))
      }
      putTelemetry(bb) {
        this.write(["telemetry"], (Lb => {
          Lb.objectStore("telemetry").put(bb)
        }))
      }
      removeTelemetry(bb, Lb) {
        this.write(["telemetry"], (Qb => {
          Qb.objectStore("telemetry").delete([bb, Lb])
        }))
      }
      putDom(bb) {
        this.write(["dom"], (Lb => {
          Lb.objectStore("dom").put(bb)
        }))
      }
      queueDom(bb, Lb, Qb) {
        this.write(["recordings", "dom", "domTail"], (Yb => {
          Yb.objectStore("recordings").put(bb), Yb.objectStore("dom").put(Lb), Yb.objectStore("domTail").delete(fb(Lb.recordingId, Qb))
        }), (Yb => {
          console.warn(`Session replay couldn't journal page recording chunk ${Lb.sequence}; a closing tab may lose it.`, Yb), this.write(["recordings", "domTail"], (Yb => {
            Yb.objectStore("recordings").put(bb), Yb.objectStore("domTail").delete(fb(Lb.recordingId, Qb))
          }))
        }))
      }
      putDomTail(bb) {
        this.tailRecordings.add(bb.recordingId), this.write(["domTail"], (Lb => {
          Lb.objectStore("domTail").put(bb)
        }))
      }
      removeDomTail(bb, Lb) {
        this.write(["domTail"], (Qb => {
          Qb.objectStore("domTail").delete(fb(bb, Lb))
        }))
      }
      removeDom(bb, Lb) {
        this.write(["dom"], (Qb => {
          Qb.objectStore("dom").delete([bb, Lb])
        }))
      }
      putTimeline(bb) {
        this.write(["timeline"], (Lb => {
          Lb.objectStore("timeline").put(bb)
        }))
      }
      removeTimeline(bb, Lb) {
        0 !== Lb.length && this.write(["timeline"], (Qb => {
          const Yb = Qb.objectStore("timeline");
          for (const Vb of Lb) Yb.delete([bb, Vb])
        }))
      }
      async listRecordings() {
        const bb = await this.open();
        return await Hb(bb.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(bb) {
        const Lb = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          Qb = rb(bb.recordingId),
          Yb = bb => Hb(Lb.objectStore(bb).getAll(Qb)),
          [Vb, Sb, fb, mb, Ab, Fb, wb, Xb] = await Promise.all([Yb("videoHeaders"), Yb("videoChunks"), Yb("videoSequences"), Yb("videoProgress"), Yb("telemetry"), Yb("dom"), Yb("domTail"), Yb("timeline")]);
        return {
          recording: bb,
          telemetry: Ab,
          dom: Fb,
          domTails: wb,
          timeline: Xb,
          video: Vb.map((bb => {
            var Lb, Qb, Yb;
            return {
              header: bb,
              sequence: null !== (Lb = null === (Qb = fb.find((Lb => Lb.segmentId === bb.segmentId))) || void 0 === Qb ? void 0 : Qb.sequence) && void 0 !== Lb ? Lb : null,
              progress: null !== (Yb = mb.find((Lb => Lb.segmentId === bb.segmentId))) && void 0 !== Yb ? Yb : null,
              chunks: Sb.filter((Lb => Lb.segmentId === bb.segmentId))
            }
          }))
        }
      }
      async deleteRecording(bb) {
        const Lb = (await this.open()).transaction([...Vb], "readwrite");
        Lb.objectStore("recordings").delete(bb);
        for (const Qb of Vb.slice(1)) Lb.objectStore(Qb).delete(rb(bb));
        await Sb(Lb)
      }
      async forgetSent(bb, Lb) {
        const Qb = (await this.open()).transaction([...Vb], "readwrite"),
          {
            recordingId: Yb
          } = bb;
        Qb.objectStore("recordings").put(bb);
        for (const Vb of Lb.videoSegmentIds) Qb.objectStore("videoHeaders").delete([Yb, Vb]), Qb.objectStore("videoChunks").delete(fb(Yb, Vb)), Qb.objectStore("videoSequences").delete([Yb, Vb]), Qb.objectStore("videoProgress").delete([Yb, Vb]);
        for (const Vb of Lb.telemetrySequences) Qb.objectStore("telemetry").delete([Yb, Vb]);
        for (const Vb of Lb.domSequences) Qb.objectStore("dom").delete([Yb, Vb]);
        for (const Vb of Lb.domTailChunks) Qb.objectStore("domTail").delete(fb(Yb, Vb));
        for (const Vb of Lb.timelineUuids) Qb.objectStore("timeline").delete([Yb, Vb]);
        await Sb(Qb)
      }
      write(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bb => {
          this.fail(bb)
        };
        if (this.failed) return;
        const Yb = Yb => {
          try {
            var Vb;
            const Hb = Yb.transaction(bb, "readwrite");
            Lb(Hb), null === (Vb = Hb.commit) || void 0 === Vb || Vb.call(Hb), Sb(Hb).catch(Qb)
          } catch (Hb) {
            Qb(Hb)
          }
        };
        null === this.db ? this.open().then(Yb, (bb => {
          this.fail(bb)
        })) : Yb(this.db)
      }
      fail(bb) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", bb), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const bb = bb => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", bb)
        };
        try {
          const Lb = this.db.transaction(["domTail"], "readwrite");
          for (const bb of this.tailRecordings) Lb.objectStore("domTail").delete(rb(bb));
          Sb(Lb).catch(bb)
        } catch (Lb) {
          bb(Lb)
        }
      }
      open() {
        return this.opening ??= new Promise(((bb, Lb) => {
          const Qb = indexedDB.open(Yb.i, 5);
          Qb.onupgradeneeded = bb => {
            const Lb = Qb.result;
            bb.oldVersion < 1 && (Lb.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), Lb.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), Lb.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), Lb.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), Lb.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), bb.oldVersion < 2 && Lb.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), bb.oldVersion < 3 && Lb.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), bb.oldVersion < 4 && Lb.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), Lb.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let Vb = !1;
          Qb.onblocked = () => {
            Vb = !0, Lb(new Error("An older tab holds the upload journal at an earlier version"))
          }, Qb.onsuccess = () => {
            Vb ? Qb.result.close() : (this.db = Qb.result, this.db.onversionchange = () => {
              var bb;
              this.dropTails(), null === (bb = this.db) || void 0 === bb || bb.close(), this.db = null, this.opening = null
            }, bb(Qb.result))
          }, Qb.onerror = () => {
            Lb(Qb.error)
          }
        })), this.opening
      }
    }
  },
  43633: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb,
      g: () => Hb,
      k: () => rb
    });
    var Yb = Qb(43608);
    const Vb = new TextEncoder;

    function Hb(bb, Lb) {
      return new Blob([Vb.encode(`${JSON.stringify(bb)}\n`), Lb], {
        type: "text/plain"
      })
    }
    class Sb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = bb, this.relay = Lb, this.nowMs = Qb, this.refused = !1, this.skipUntilMs = 0
      }
      async send(bb, Lb, Qb, Vb, Sb) {
        if (this.goesDirect(Lb, Qb)) return null;
        const rb = Hb({
            token: this.token,
            contentType: Qb,
            target: bb
          }, Lb),
          fb = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: rb,
            signal: Vb
          };
        let mb;
        try {
          const bb = Lb.byteLength <= Yb.e ? await Yb.i.fetch(this.relay.url, fb, rb.size, Qb) : await fetch(this.relay.url, fb);
          if (!bb.ok) throw new Error(`HTTP ${bb.status}`);
          if (mb = await bb.json(), "refused" !== mb.outcome && ("forwarded" !== mb.outcome || !Number.isInteger(mb.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(mb)}`)
        } catch (Ab) {
          if (!0 === (null === Sb || void 0 === Sb ? void 0 : Sb.aborted)) throw Ab;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Ab), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === mb.outcome ? (console.info(`Session replay's part joiner refused to relay (${mb.reason}); uploading straight to storage.`), this.refused = !0, null) : mb.status
      }
      beacon(bb, Lb, Qb, Yb) {
        if (this.goesDirect(Lb, Qb)) return null;
        const Vb = Hb({
          token: this.token,
          contentType: Qb,
          target: bb
        }, Lb);
        return Yb.sendUploadBeacon(this.relay.url, Vb, Vb.size)
      }
      goesDirect(bb, Lb) {
        return this.refused || this.nowMs() < this.skipUntilMs || bb.byteLength > this.relay.maxBytes || "video/mp4" === Lb
      }
    }

    function rb(bb) {
      return void 0 === (null === bb || void 0 === bb ? void 0 : bb.relay) ? null : new Sb(bb.token, bb.relay)
    }
    class fb {
      constructor() {
        this.relays = new Map
      }
      for (bb) {
        let Lb = this.relays.get(bb.recordingId);
        return void 0 === Lb && (Lb = rb(bb.partJoiner), this.relays.set(bb.recordingId, Lb)), Lb
      }
    }
  },
  43647: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Gb,
      e: () => Xb,
      f: () => fb
    });
    var Yb = Qb(43608),
      Vb = Qb(1497),
      Hb = Qb(43642);
    const Sb = 1024;

    function rb(bb) {
      return 6e4 + Math.ceil(bb / 16384 * 1e3)
    }

    function fb(bb, Lb, Qb) {
      const Vb = new FormData;
      let Hb = Lb.byteLength + Sb;
      for (const [Sb, rb] of Object.entries(bb.fields)) Vb.append(Sb, rb), Hb += (0, Yb.k)(Sb) + (0, Yb.k)(rb);
      return Vb.append("file", new Blob([Lb], {
        type: Qb
      })), {
        form: Vb,
        byteLength: Hb
      }
    }

    function mb(bb, Lb, Qb) {
      return new Hb.d(`Segment ${bb} failed with ${Lb}${null===Qb?"":` (${Qb})`}`, Lb, Qb)
    }

    function Ab(bb) {
      if (bb < 200 || bb > 299) throw mb("POST", bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Fb(bb, Lb) {
      if ((bb < 200 || bb > 299) && (!Lb || 412 !== bb)) throw mb("PUT", bb, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function wb(bb) {
      var Lb, Qb;
      if (bb.ok) return null;
      let Yb;
      try {
        Yb = await bb.text()
      } catch (Vb) {
        return console.warn("Session replay couldn't read storage's error answer", Vb), null
      }
      return null !== (Lb = null === (Qb = /<Code>([^<]+)<\/Code>/.exec(Yb)) || void 0 === Qb ? void 0 : Qb[1]) && void 0 !== Lb ? Lb : null
    }
    class Xb {
      constructor(bb) {
        var Lb;
        let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = bb, this.deadline = void 0, this.relay = void 0, this.deadline = Qb.deadline, this.relay = null !== (Lb = Qb.relay) && void 0 !== Lb ? Lb : null
      }
      requestPutUrl(bb) {
        return this.presign(bb)
      }
      requestPostTargets(bb) {
        return this.presign(bb)
      }
      async presign(bb) {
        const Lb = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(bb),
          signal: this.signal(6e4)
        });
        if (!Lb.ok) throw new Hb.d(`Segment presign failed with ${Lb.status}`, Lb.status);
        return await Lb.json()
      }
      async put(bb, Lb, Qb, Vb) {
        const Hb = await this.sendThroughRelay({
          method: "PUT",
          url: bb,
          ifNoneMatch: Vb
        }, Lb, Qb);
        if (null !== Hb) return void Fb(Hb, Vb);
        const Sb = {
            method: "PUT",
            headers: {
              "Content-Type": Qb,
              ...Vb ? {
                "If-None-Match": "*"
              } : {}
            },
            body: Lb,
            signal: this.signal(rb(Lb.byteLength))
          },
          fb = Lb.byteLength <= Yb.e ? await Yb.i.fetch(bb, Sb, Lb.byteLength, Qb) : await fetch(bb, Sb);
        Fb(fb.status, Vb, await wb(fb))
      }
      async post(bb, Lb, Qb) {
        const Vb = await this.sendThroughRelay({
          method: "POST",
          url: bb.url,
          fields: bb.fields
        }, Lb, Qb);
        if (null !== Vb) return void Ab(Vb);
        const {
          form: Hb,
          byteLength: Sb
        } = fb(bb, Lb, Qb), mb = {
          method: "POST",
          body: Hb,
          signal: this.signal(rb(Sb))
        }, Fb = Sb <= Yb.e ? await Yb.i.fetch(bb.url, mb, Sb, Qb) : await fetch(bb.url, mb);
        Ab(Fb.status, await wb(Fb))
      }
      async sendThroughRelay(bb, Lb, Qb) {
        return null === this.relay ? null : await this.relay.send(bb, Lb, Qb, this.signal(rb(Lb.byteLength)), this.deadline)
      }
      signal(bb) {
        const Lb = (0, Vb.w)(bb);
        return void 0 === this.deadline ? Lb : (0, Vb.n)([this.deadline, Lb])
      }
    }
    class Gb {
      async requestPutUrl(bb) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(bb) {
        return {
          targets: Array.from({
            length: bb.parts.count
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
  43584: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb
    });
    var Yb = Qb(39088),
      Vb = Qb.n(Yb);

    function Hb() {
      return Vb()('(()=>{var bb={16:(bb,Lb,Qb)=>{function Yb(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Vb(bb){return bb instanceof Uint8Array&&(!Yb()||!Buffer.isBuffer(bb))}function Hb(bb){return bb instanceof ArrayBuffer}function Sb(bb){return!!Yb()&&Buffer.isBuffer(bb)}var rb=Qb(18).b,fb=Qb(22).b,mb="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";Lb.b=function(bb){if(!Vb(bb)&&!Hb(bb)&&!Sb(bb))throw new TypeError(mb);var Lb=!1,Qb=!1;Vb(bb)?Lb=!0:Hb(bb)&&(Qb=!0,bb=new Uint8Array(bb));var Yb,rb,Ab,Fb=new fb(bb),wb=Fb.maxCompressedLength();if(Lb?(Yb=new Uint8Array(wb),Ab=Fb.compressToBuffer(Yb)):Qb?(Yb=new ArrayBuffer(wb),rb=new Uint8Array(Yb),Ab=Fb.compressToBuffer(rb)):(Yb=Buffer.alloc(wb),Ab=Fb.compressToBuffer(Yb)),!Yb.slice){var Xb=new Uint8Array(Array.prototype.slice.call(Yb,0,Ab));if(Lb)return Xb;if(Qb)return Xb.buffer;throw new Error("Not implemented")}return Yb.slice(0,Ab)}},22:(bb,Lb)=>{var Qb=new Array(15);function Yb(bb,Lb){return 506832829*bb>>>Lb}function Vb(bb,Lb){return bb[Lb]+(bb[Lb+1]<<8)+(bb[Lb+2]<<16)+(bb[Lb+3]<<24)}function Hb(bb,Lb,Qb){return bb[Lb]===bb[Qb]&&bb[Lb+1]===bb[Qb+1]&&bb[Lb+2]===bb[Qb+2]&&bb[Lb+3]===bb[Qb+3]}function Sb(bb,Lb,Qb,Yb,Vb){return Qb<=60?(Yb[Vb]=Qb-1<<2,Vb+=1):Qb<256?(Yb[Vb]=240,Yb[Vb+1]=Qb-1,Vb+=2):(Yb[Vb]=244,Yb[Vb+1]=Qb-1&255,Yb[Vb+2]=Qb-1>>>8,Vb+=3),function(bb,Lb,Qb,Yb,Vb){var Hb;for(Hb=0;Hb<Vb;Hb++)Qb[Yb+Hb]=bb[Lb+Hb]}(bb,Lb,Yb,Vb,Qb),Vb+Qb}function rb(bb,Lb,Qb,Yb){return Yb<12&&Qb<2048?(bb[Lb]=1+(Yb-4<<2)+(Qb>>>8<<5),bb[Lb+1]=255&Qb,Lb+2):(bb[Lb]=2+(Yb-1<<2),bb[Lb+1]=255&Qb,bb[Lb+2]=Qb>>>8,Lb+3)}function fb(bb,Lb,Qb,Yb){for(;Yb>=68;)Lb=rb(bb,Lb,Qb,64),Yb-=64;return Yb>64&&(Lb=rb(bb,Lb,Qb,60),Yb-=60),rb(bb,Lb,Qb,Yb)}function mb(bb,Lb,rb,mb,Ab){for(var Fb=1;1<<Fb<=rb&&Fb<=14;)Fb+=1;var wb=32-(Fb-=1);"undefined"===typeof Qb[Fb]&&(Qb[Fb]=new Uint16Array(1<<Fb));var Xb,Gb=Qb[Fb];for(Xb=0;Xb<Gb.length;Xb++)Gb[Xb]=0;var Tb,kb,ib,ab,lb,Nb,sb,xb,zb,Pb,gb=Lb+rb,Jb=Lb,eb=Lb,Kb=!0;if(rb>=15)for(Tb=gb-15,ib=Yb(Vb(bb,Lb+=1),wb);Kb;){Nb=32,ab=Lb;do{if(kb=ib,sb=Nb>>>5,Nb+=1,ab=(Lb=ab)+sb,Lb>Tb){Kb=!1;break}ib=Yb(Vb(bb,ab),wb),lb=Jb+Gb[kb],Gb[kb]=Lb-Jb}while(!Hb(bb,Lb,lb));if(!Kb)break;Ab=Sb(bb,eb,Lb-eb,mb,Ab);do{for(xb=Lb,zb=4;Lb+zb<gb&&bb[Lb+zb]===bb[lb+zb];)zb+=1;if(Lb+=zb,Ab=fb(mb,Ab,xb-lb,zb),eb=Lb,Lb>=Tb){Kb=!1;break}Gb[Yb(Vb(bb,Lb-1),wb)]=Lb-1-Jb,lb=Jb+Gb[Pb=Yb(Vb(bb,Lb),wb)],Gb[Pb]=Lb-Jb}while(Hb(bb,Lb,lb));if(!Kb)break;ib=Yb(Vb(bb,Lb+=1),wb)}return eb<gb&&(Ab=Sb(bb,eb,gb-eb,mb,Ab)),Ab}function Ab(bb){this.array=bb}Ab.prototype.maxCompressedLength=function(){var bb=this.array.length;return 32+bb+Math.floor(bb/6)},Ab.prototype.compressToBuffer=function(bb){var Lb,Qb=this.array,Yb=Qb.length,Vb=0,Hb=0;for(Hb=function(bb,Lb,Qb){do{Lb[Qb]=127&bb,(bb>>>=7)>0&&(Lb[Qb]+=128),Qb+=1}while(bb>0);return Qb}(Yb,bb,Hb);Vb<Yb;)Hb=mb(Qb,Vb,Lb=Math.min(Yb-Vb,65536),bb,Hb),Vb+=Lb;return Hb},Lb.b=Ab},18:(bb,Lb)=>{var Qb=[0,255,65535,16777215,4294967295];function Yb(bb,Lb,Qb,Yb,Vb){var Hb;for(Hb=0;Hb<Vb;Hb++)Qb[Yb+Hb]=bb[Lb+Hb]}function Vb(bb,Lb,Qb,Yb){var Vb;for(Vb=0;Vb<Yb;Vb++)bb[Lb+Vb]=bb[Lb-Qb+Vb]}function Hb(bb){this.array=bb,this.pos=0}Hb.prototype.readUncompressedLength=function(){for(var bb,Lb,Qb=0,Yb=0;Yb<32&&this.pos<this.array.length;){if(bb=this.array[this.pos],this.pos+=1,(Lb=127&bb)<<Yb>>>Yb!==Lb)return-1;if(Qb|=Lb<<Yb,bb<128)return Qb;Yb+=7}return-1},Hb.prototype.uncompressToBuffer=function(bb){for(var Lb,Hb,Sb,rb,fb=this.array,mb=fb.length,Ab=this.pos,Fb=0;Ab<fb.length;)if(Lb=fb[Ab],Ab+=1,0===(3&Lb)){if((Hb=1+(Lb>>>2))>60){if(Ab+3>=mb)return!1;Sb=Hb-60,Hb=1+((Hb=fb[Ab]+(fb[Ab+1]<<8)+(fb[Ab+2]<<16)+(fb[Ab+3]<<24))&Qb[Sb]),Ab+=Sb}if(Ab+Hb>mb)return!1;Yb(fb,Ab,bb,Fb,Hb),Ab+=Hb,Fb+=Hb}else{switch(3&Lb){case 1:Hb=4+(Lb>>>2&7),rb=fb[Ab]+(Lb>>>5<<8),Ab+=1;break;case 2:if(Ab+1>=mb)return!1;Hb=1+(Lb>>>2),rb=fb[Ab]+(fb[Ab+1]<<8),Ab+=2;break;case 3:if(Ab+3>=mb)return!1;Hb=1+(Lb>>>2),rb=fb[Ab]+(fb[Ab+1]<<8)+(fb[Ab+2]<<16)+(fb[Ab+3]<<24),Ab+=4}if(0===rb||rb>Fb)return!1;Vb(bb,Fb,rb,Hb),Fb+=Hb}return!0},Lb.b=Hb}},Lb={};var Qb=function Qb(Yb){var Vb=Lb[Yb];if(void 0!==Vb)return Vb.exports;var Hb=Lb[Yb]={exports:{}};return bb[Yb](Hb,Hb.exports,Qb),Hb.exports}(16);function Yb(bb){const Lb=(new TextEncoder).encode(bb);return{bytes:(0,Qb.b)(Lb),inflatedBytes:Lb.byteLength}}const Vb=self;self.onmessage=bb=>{const{id:Lb,text:Qb}=bb.data,Hb={id:Lb,...Yb(Qb)};Vb.postMessage(Hb,[Hb.bytes.buffer])}})();', "Worker", void 0, Qb.p + "replayDomChunk.worker.b45c83c2.worker.js")
    }
    class Sb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = bb, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(bb) {
        return new Promise(((Lb, Qb) => {
          var Yb;
          const Vb = null !== (Yb = this.worker) && void 0 !== Yb ? Yb : this.start();
          if (null === Vb) return void Qb(this.failure);
          const Hb = this.nextId++;
          this.waiting.set(Hb, {
            resolve: Lb,
            reject: Qb
          });
          const Sb = {
            id: Hb,
            text: bb
          };
          Vb.postMessage(Sb), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Hb
        } catch (bb) {
          return this.broke(`didn't start: ${String(bb)}`), null
        }
        return this.worker.onmessage = bb => {
          const {
            id: Lb,
            bytes: Qb,
            inflatedBytes: Yb
          } = bb.data, Vb = this.waiting.get(Lb);
          this.waiting.delete(Lb), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Vb || void 0 === Vb || Vb.resolve({
            bytes: Qb,
            inflatedBytes: Yb
          })
        }, this.worker.onerror = bb => {
          this.broke(bb.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const bb = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - bb > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(bb) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${bb}`), this.fail(new Error(`page recording worker failed: ${bb}`))
      }
      fail(bb) {
        var Lb;
        this.failure ??= bb, this.stopWatchdog(), null === (Lb = this.worker) || void 0 === Lb || Lb.terminate(), this.worker = null;
        for (const {
            reject: Qb
          }
          of this.waiting.values()) Qb(bb);
        this.waiting.clear()
      }
    }
  },
  43557: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb
    });
    var Yb = Qb(43566);

    function Vb(bb) {
      const Lb = (new TextEncoder).encode(bb);
      return {
        bytes: (0, Yb.b)(Lb),
        inflatedBytes: Lb.byteLength
      }
    }
  },
  43589: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb
    });
    const Yb = 20;
    let Vb = Date.now() - performance.now();

    function Hb() {
      const bb = performance.now(),
        Lb = Date.now();
      return Math.abs(Lb - (bb + Vb)) > Yb && (Vb = Lb - bb), bb + Vb
    }
  },
  43593: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb
    });
    var Yb = Qb(43597),
      Vb = Qb(43606),
      Hb = Qb(1484);

    function Sb() {
      return {
        segmentUploadUrl: `${Hb.clientSideServerUrls.indexUrl}${Yb.o}`,
        manifestUrl: `${Hb.clientSideServerUrls.indexUrl}${Yb.i}`,
        timeline: {
          url: `${Hb.clientSideServerUrls.indexUrl}${Vb.n}`,
          maxEvents: Vb.h,
          maxBodyBytes: Vb.d
        }
      }
    }
  },
  43608: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      i: () => Sb,
      k: () => Hb
    });
    var Yb = Qb(2067);
    const Vb = 32768;

    function Hb(bb) {
      return (new TextEncoder).encode(bb).byteLength
    }
    const Sb = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(bb, Lb, Qb, Vb, Hb) {
        if (this.inFlightBytes + Qb > 49152) return await fetch(bb, Lb);
        this.inFlightBytes += Qb, this.countLabel(Vb, 1), null === Hb || void 0 === Hb || Hb(!0);
        const Sb = () => {
          this.inFlightBytes -= Qb, this.countLabel(Vb, -1)
        };
        let rb;
        try {
          rb = await fetch(bb, {
            ...Lb,
            keepalive: !0
          })
        } catch (mb) {
          var fb;
          if (Sb(), null !== (fb = Lb.signal) && void 0 !== fb && fb.aborted || (0, Yb.d)()) throw mb;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", mb), null === Hb || void 0 === Hb || Hb(!1), await fetch(bb, Lb)
        }
        return Sb(), rb
      }
      isInFlight(bb) {
        var Lb;
        return (null !== (Lb = this.inFlightLabels.get(bb)) && void 0 !== Lb ? Lb : 0) > 0
      }
      sendBeacon(bb, Lb) {
        const Qb = Hb(Lb);
        return !(this.inFlightBytes + Qb > 57344) && this.beaconSent(navigator.sendBeacon(bb, new Blob([Lb], {
          type: "text/plain"
        })), Qb)
      }
      sendUploadBeacon(bb, Lb, Qb) {
        return !(this.inFlightBytes + Qb > 40960) && this.beaconSent(navigator.sendBeacon(bb, Lb), Qb)
      }
      countLabel(bb, Lb) {
        var Qb;
        void 0 !== bb && this.inFlightLabels.set(bb, (null !== (Qb = this.inFlightLabels.get(bb)) && void 0 !== Qb ? Qb : 0) + Lb)
      }
      beaconSent(bb, Lb) {
        return bb && (this.inFlightBytes += Lb, setTimeout((() => {
          this.inFlightBytes -= Lb
        }), 1e4)), bb
      }
    }
  },
  43617: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb
    });
    var Yb = Qb(43608),
      Vb = Qb(1497);
    const Hb = 6e4;
    async function Sb(bb, Lb) {
      const Qb = JSON.stringify(Lb);
      try {
        const Lb = await Yb.i.fetch(bb, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: Qb,
          signal: (0, Vb.w)(Hb)
        }, (0, Yb.k)(Qb));
        return await async function(bb) {
          if (!bb.ok) return 413 === bb.status ? "refused" : "retryLater";
          const Lb = await bb.json();
          return "rejected" in Lb ? (console.warn(`Session replay manifest refused: ${Lb.reason}`), Lb.retryable ? "retryLater" : "refused") : "uploaded"
        }(Lb)
      } catch (Sb) {
        return console.warn("Session replay manifest upload failed.", Sb), "retryLater"
      }
    }
  },
  43626: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      h: () => fb
    });
    var Yb = Qb(43608);
    const Vb = 16384,
      Hb = 100,
      Sb = (0, Yb.k)(',"domSegments":[]');

    function rb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vb;
      const {
        domSegments: rb,
        ...fb
      } = bb.manifest, mb = () => ({
        ...bb,
        manifest: {
          ...fb,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Ab = (0, Yb.k)(JSON.stringify(mb())), Fb = [];
      let wb = {
          request: mb(),
          items: []
        },
        Xb = Ab;
      const Gb = (bb, Lb) => {
          var Qb;
          return "domSegments" === Lb ? null !== (Qb = bb.manifest.domSegments) && void 0 !== Qb ? Qb : [] : "creatorGrants" === Lb ? bb.creatorGrants : bb.manifest[Lb]
        },
        Tb = (bb, Lb, Qb) => Qb + (bb.length > 0 ? 1 : "domSegments" === Lb.list ? Sb : 0);
      for (const Vb of Lb) {
        const bb = (0, Yb.k)(JSON.stringify(Vb.value));
        let Lb = Gb(wb.request, Vb.list);
        wb.items.length > 0 && (Xb + Tb(Lb, Vb, bb) > Qb || Lb.length >= Hb) && (Fb.push(wb), wb = {
          request: mb(),
          items: []
        }, Xb = Ab, Lb = Gb(wb.request, Vb.list)), Xb += Tb(Lb, Vb, bb), "domSegments" === Vb.list && (wb.request.manifest.domSegments = Lb), Lb.push(Vb.value), wb.items.push(Vb)
      }
      return Fb.push(wb), Fb
    }

    function fb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb;
      return rb(bb, function(bb) {
        var Lb;
        return [...bb.creatorGrants.map((bb => ({
          list: "creatorGrants",
          value: bb
        }))), ...bb.manifest.games.map((bb => ({
          list: "games",
          value: bb
        }))), ...bb.manifest.videoSegments.map((bb => ({
          list: "videoSegments",
          value: bb
        }))), ...bb.manifest.telemetrySegments.map((bb => ({
          list: "telemetrySegments",
          value: bb
        }))), ...(null !== (Lb = bb.manifest.domSegments) && void 0 !== Lb ? Lb : []).map((bb => ({
          list: "domSegments",
          value: bb
        })))]
      }(bb), Lb).map((bb => {
        let {
          request: Lb
        } = bb;
        return Lb
      }))
    }
  },
  43642: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb extends Error {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(bb), this.status = Lb, this.storageCode = Qb
      }
    }
  },
  43606: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      h: () => Hb,
      j: () => Sb,
      k: () => rb,
      n: () => Yb
    });
    const Yb = "/index/replay/timeline",
      Vb = 102400,
      Hb = 100,
      Sb = 64,
      rb = 32768
  },
  43597: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb,
      g: () => fb,
      i: () => Vb,
      k: () => Hb,
      o: () => Yb,
      p: () => Sb
    });
    const Yb = "/index/replay/segment-upload-url",
      Vb = "/index/replay/manifest";
    const Hb = 65536;

    function Sb(bb) {
      return {
        count: Math.ceil(bb.segmentDurationMs / bb.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * bb.bitrate / 8 * (bb.partDurationMs / 1e3)) + 32768
      }
    }
    const rb = 24576,
      fb = (Math.ceil(rb / 3), 432e5)
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);