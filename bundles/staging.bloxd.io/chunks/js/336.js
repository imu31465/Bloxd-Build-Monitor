export const id = 336;
export const ids = [336];
export const modules = {
  42559: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => aO
    });
    var TO = MO(7270);
    const SO = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function HO(OO) {
      return new Promise(((DO, MO) => {
        OO.onsuccess = () => {
          DO(OO.result)
        }, OO.onerror = () => {
          MO(OO.error)
        }
      }))
    }

    function IO(OO) {
      return new Promise(((DO, MO) => {
        OO.oncomplete = () => {
          DO()
        }, OO.onerror = () => {
          MO(OO.error)
        }, OO.onabort = () => {
          var DO;
          MO(null !== (DO = OO.error) && void 0 !== DO ? DO : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function uO(OO) {
      return IDBKeyRange.bound([OO], [OO, []])
    }

    function kO(OO, DO) {
      return IDBKeyRange.bound([OO, DO], [OO, DO, []])
    }
    class aO {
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
      putRecording(OO) {
        this.write(["recordings"], (DO => {
          DO.objectStore("recordings").put(OO)
        }))
      }
      putVideoSequence(OO, DO, MO) {
        this.write(["recordings", "videoSequences"], (TO => {
          TO.objectStore("recordings").put(OO), TO.objectStore("videoSequences").put({
            recordingId: OO.recordingId,
            segmentId: DO,
            sequence: MO
          })
        }))
      }
      appendVideo(OO, DO) {
        this.write(["videoHeaders", "videoChunks"], (MO => {
          MO.objectStore("videoHeaders").put(OO);
          const TO = MO.objectStore("videoChunks");
          for (const OO of DO) TO.put(OO)
        }))
      }
      putVideoProgress(OO, DO) {
        this.write(["videoProgress", "videoChunks"], (MO => {
          if (MO.objectStore("videoProgress").put(OO), DO > 0) {
            const {
              recordingId: TO,
              segmentId: SO
            } = OO;
            MO.objectStore("videoChunks").delete(IDBKeyRange.bound([TO, SO, 0], [TO, SO, DO], !1, !0))
          }
        }))
      }
      removeVideoChunks(OO, DO) {
        this.write(["videoChunks"], (MO => {
          MO.objectStore("videoChunks").delete(kO(OO, DO))
        }))
      }
      removeVideo(OO, DO) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (MO => {
          MO.objectStore("videoHeaders").delete([OO, DO]), MO.objectStore("videoChunks").delete(kO(OO, DO)), MO.objectStore("videoSequences").delete([OO, DO]), MO.objectStore("videoProgress").delete([OO, DO])
        }))
      }
      putTelemetry(OO) {
        this.write(["telemetry"], (DO => {
          DO.objectStore("telemetry").put(OO)
        }))
      }
      removeTelemetry(OO, DO) {
        this.write(["telemetry"], (MO => {
          MO.objectStore("telemetry").delete([OO, DO])
        }))
      }
      putDom(OO) {
        this.write(["dom"], (DO => {
          DO.objectStore("dom").put(OO)
        }))
      }
      queueDom(OO, DO, MO) {
        this.write(["recordings", "dom", "domTail"], (TO => {
          TO.objectStore("recordings").put(OO), TO.objectStore("dom").put(DO), TO.objectStore("domTail").delete(kO(DO.recordingId, MO))
        }), (TO => {
          console.warn(`Session replay couldn't journal page recording chunk ${DO.sequence}; a closing tab may lose it.`, TO), this.write(["recordings", "domTail"], (TO => {
            TO.objectStore("recordings").put(OO), TO.objectStore("domTail").delete(kO(DO.recordingId, MO))
          }))
        }))
      }
      putDomTail(OO) {
        this.tailRecordings.add(OO.recordingId), this.write(["domTail"], (DO => {
          DO.objectStore("domTail").put(OO)
        }))
      }
      removeDomTail(OO, DO) {
        this.write(["domTail"], (MO => {
          MO.objectStore("domTail").delete(kO(OO, DO))
        }))
      }
      removeDom(OO, DO) {
        this.write(["dom"], (MO => {
          MO.objectStore("dom").delete([OO, DO])
        }))
      }
      putTimeline(OO) {
        this.write(["timeline"], (DO => {
          DO.objectStore("timeline").put(OO)
        }))
      }
      removeTimeline(OO, DO) {
        0 !== DO.length && this.write(["timeline"], (MO => {
          const TO = MO.objectStore("timeline");
          for (const SO of DO) TO.delete([OO, SO])
        }))
      }
      async listRecordings() {
        const OO = await this.open();
        return await HO(OO.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(OO) {
        const DO = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          MO = uO(OO.recordingId),
          TO = OO => HO(DO.objectStore(OO).getAll(MO)),
          [SO, IO, kO, aO, QO, LO, gO, zO] = await Promise.all([TO("videoHeaders"), TO("videoChunks"), TO("videoSequences"), TO("videoProgress"), TO("telemetry"), TO("dom"), TO("domTail"), TO("timeline")]);
        return {
          recording: OO,
          telemetry: QO,
          dom: LO,
          domTails: gO,
          timeline: zO,
          video: SO.map((OO => {
            var DO, MO, TO;
            return {
              header: OO,
              sequence: null !== (DO = null === (MO = kO.find((DO => DO.segmentId === OO.segmentId))) || void 0 === MO ? void 0 : MO.sequence) && void 0 !== DO ? DO : null,
              progress: null !== (TO = aO.find((DO => DO.segmentId === OO.segmentId))) && void 0 !== TO ? TO : null,
              chunks: IO.filter((DO => DO.segmentId === OO.segmentId))
            }
          }))
        }
      }
      async deleteRecording(OO) {
        const DO = (await this.open()).transaction([...SO], "readwrite");
        DO.objectStore("recordings").delete(OO);
        for (const MO of SO.slice(1)) DO.objectStore(MO).delete(uO(OO));
        await IO(DO)
      }
      async forgetSent(OO, DO) {
        const MO = (await this.open()).transaction([...SO], "readwrite"),
          {
            recordingId: TO
          } = OO;
        MO.objectStore("recordings").put(OO);
        for (const SO of DO.videoSegmentIds) MO.objectStore("videoHeaders").delete([TO, SO]), MO.objectStore("videoChunks").delete(kO(TO, SO)), MO.objectStore("videoSequences").delete([TO, SO]), MO.objectStore("videoProgress").delete([TO, SO]);
        for (const SO of DO.telemetrySequences) MO.objectStore("telemetry").delete([TO, SO]);
        for (const SO of DO.domSequences) MO.objectStore("dom").delete([TO, SO]);
        for (const SO of DO.domTailChunks) MO.objectStore("domTail").delete(kO(TO, SO));
        for (const SO of DO.timelineUuids) MO.objectStore("timeline").delete([TO, SO]);
        await IO(MO)
      }
      write(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OO => {
          this.fail(OO)
        };
        if (this.failed) return;
        const TO = TO => {
          try {
            var SO;
            const HO = TO.transaction(OO, "readwrite");
            DO(HO), null === (SO = HO.commit) || void 0 === SO || SO.call(HO), IO(HO).catch(MO)
          } catch (HO) {
            MO(HO)
          }
        };
        null === this.db ? this.open().then(TO, (OO => {
          this.fail(OO)
        })) : TO(this.db)
      }
      fail(OO) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", OO), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const OO = OO => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", OO)
        };
        try {
          const DO = this.db.transaction(["domTail"], "readwrite");
          for (const OO of this.tailRecordings) DO.objectStore("domTail").delete(uO(OO));
          IO(DO).catch(OO)
        } catch (DO) {
          OO(DO)
        }
      }
      open() {
        return this.opening ??= new Promise(((OO, DO) => {
          const MO = indexedDB.open(TO.f, 5);
          MO.onupgradeneeded = OO => {
            const DO = MO.result;
            OO.oldVersion < 1 && (DO.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), DO.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), DO.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), DO.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), DO.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), OO.oldVersion < 2 && DO.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), OO.oldVersion < 3 && DO.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), OO.oldVersion < 4 && DO.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), DO.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let SO = !1;
          MO.onblocked = () => {
            SO = !0, DO(new Error("An older tab holds the upload journal at an earlier version"))
          }, MO.onsuccess = () => {
            SO ? MO.result.close() : (this.db = MO.result, this.db.onversionchange = () => {
              var OO;
              this.dropTails(), null === (OO = this.db) || void 0 === OO || OO.close(), this.db = null, this.opening = null
            }, OO(MO.result))
          }, MO.onerror = () => {
            DO(MO.error)
          }
        })), this.opening
      }
    }
  },
  42522: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO,
      g: () => HO,
      k: () => uO
    });
    var TO = MO(42509);
    const SO = new TextEncoder;

    function HO(OO, DO) {
      return new Blob([SO.encode(`${JSON.stringify(OO)}\n`), DO], {
        type: "text/plain"
      })
    }
    class IO {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = OO, this.relay = DO, this.nowMs = MO, this.refused = !1, this.skipUntilMs = 0
      }
      async send(OO, DO, MO, SO, IO) {
        if (this.goesDirect(DO, MO)) return null;
        const uO = HO({
            token: this.token,
            contentType: MO,
            target: OO
          }, DO),
          kO = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: uO,
            signal: SO
          };
        let aO;
        try {
          const OO = DO.byteLength <= TO.c ? await TO.f.fetch(this.relay.url, kO, uO.size, MO) : await fetch(this.relay.url, kO);
          if (!OO.ok) throw new Error(`HTTP ${OO.status}`);
          if (aO = await OO.json(), "refused" !== aO.outcome && ("forwarded" !== aO.outcome || !Number.isInteger(aO.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(aO)}`)
        } catch (QO) {
          if (!0 === (null === IO || void 0 === IO ? void 0 : IO.aborted)) throw QO;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", QO), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === aO.outcome ? (console.info(`Session replay's part joiner refused to relay (${aO.reason}); uploading straight to storage.`), this.refused = !0, null) : aO.status
      }
      beacon(OO, DO, MO, TO) {
        if (this.goesDirect(DO, MO)) return null;
        const SO = HO({
          token: this.token,
          contentType: MO,
          target: OO
        }, DO);
        return TO.sendUploadBeacon(this.relay.url, SO, SO.size)
      }
      goesDirect(OO, DO) {
        return this.refused || this.nowMs() < this.skipUntilMs || OO.byteLength > this.relay.maxBytes || "video/mp4" === DO
      }
    }

    function uO(OO) {
      return void 0 === (null === OO || void 0 === OO ? void 0 : OO.relay) ? null : new IO(OO.token, OO.relay)
    }
    class kO {
      constructor() {
        this.relays = new Map
      }
      for (OO) {
        let DO = this.relays.get(OO.recordingId);
        return void 0 === DO && (DO = uO(OO.partJoiner), this.relays.set(OO.recordingId, DO)), DO
      }
    }
  },
  42534: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => EO,
      e: () => zO,
      f: () => kO
    });
    var TO = MO(42509),
      SO = MO(1520),
      HO = MO(42527);
    const IO = 1024;

    function uO(OO) {
      return 6e4 + Math.ceil(OO / 16384 * 1e3)
    }

    function kO(OO, DO, MO) {
      const SO = new FormData;
      let HO = DO.byteLength + IO;
      for (const [IO, uO] of Object.entries(OO.fields)) SO.append(IO, uO), HO += (0, TO.i)(IO) + (0, TO.i)(uO);
      return SO.append("file", new Blob([DO], {
        type: MO
      })), {
        form: SO,
        byteLength: HO
      }
    }

    function aO(OO, DO, MO) {
      return new HO.d(`Segment ${OO} failed with ${DO}${null===MO?"":` (${MO})`}`, DO, MO)
    }

    function QO(OO) {
      if (OO < 200 || OO > 299) throw aO("POST", OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function LO(OO, DO) {
      if ((OO < 200 || OO > 299) && (!DO || 412 !== OO)) throw aO("PUT", OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function gO(OO) {
      var DO, MO;
      if (OO.ok) return null;
      let TO;
      try {
        TO = await OO.text()
      } catch (SO) {
        return console.warn("Session replay couldn't read storage's error answer", SO), null
      }
      return null !== (DO = null === (MO = /<Code>([^<]+)<\/Code>/.exec(TO)) || void 0 === MO ? void 0 : MO[1]) && void 0 !== DO ? DO : null
    }
    class zO {
      constructor(OO) {
        var DO;
        let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = OO, this.deadline = void 0, this.relay = void 0, this.deadline = MO.deadline, this.relay = null !== (DO = MO.relay) && void 0 !== DO ? DO : null
      }
      requestPutUrl(OO) {
        return this.presign(OO)
      }
      requestPostTargets(OO) {
        return this.presign(OO)
      }
      async presign(OO) {
        const DO = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(OO),
          signal: this.signal(6e4)
        });
        if (!DO.ok) throw new HO.d(`Segment presign failed with ${DO.status}`, DO.status);
        return await DO.json()
      }
      async put(OO, DO, MO, SO) {
        const HO = await this.sendThroughRelay({
          method: "PUT",
          url: OO,
          ifNoneMatch: SO
        }, DO, MO);
        if (null !== HO) return void LO(HO, SO);
        const IO = {
            method: "PUT",
            headers: {
              "Content-Type": MO,
              ...SO ? {
                "If-None-Match": "*"
              } : {}
            },
            body: DO,
            signal: this.signal(uO(DO.byteLength))
          },
          kO = DO.byteLength <= TO.c ? await TO.f.fetch(OO, IO, DO.byteLength, MO) : await fetch(OO, IO);
        LO(kO.status, SO, await gO(kO))
      }
      async post(OO, DO, MO) {
        const SO = await this.sendThroughRelay({
          method: "POST",
          url: OO.url,
          fields: OO.fields
        }, DO, MO);
        if (null !== SO) return void QO(SO);
        const {
          form: HO,
          byteLength: IO
        } = kO(OO, DO, MO), aO = {
          method: "POST",
          body: HO,
          signal: this.signal(uO(IO))
        }, LO = IO <= TO.c ? await TO.f.fetch(OO.url, aO, IO, MO) : await fetch(OO.url, aO);
        QO(LO.status, await gO(LO))
      }
      async sendThroughRelay(OO, DO, MO) {
        return null === this.relay ? null : await this.relay.send(OO, DO, MO, this.signal(uO(DO.byteLength)), this.deadline)
      }
      signal(OO) {
        const DO = (0, SO.A)(OO);
        return void 0 === this.deadline ? DO : (0, SO.n)([this.deadline, DO])
      }
    }
    class EO {
      async requestPutUrl(OO) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(OO) {
        return {
          targets: Array.from({
            length: OO.parts.count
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
  42483: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO
    });
    var TO = MO(41154),
      SO = MO.n(TO);

    function HO() {
      return SO()('(()=>{var OO={10:(OO,DO,MO)=>{function TO(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function SO(OO){return OO instanceof Uint8Array&&(!TO()||!Buffer.isBuffer(OO))}function HO(OO){return OO instanceof ArrayBuffer}function IO(OO){return!!TO()&&Buffer.isBuffer(OO)}var uO=MO(14).d,kO=MO(16).b,aO="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";DO.e=function(OO){if(!SO(OO)&&!HO(OO)&&!IO(OO))throw new TypeError(aO);var DO=!1,MO=!1;SO(OO)?DO=!0:HO(OO)&&(MO=!0,OO=new Uint8Array(OO));var TO,uO,QO,LO=new kO(OO),gO=LO.maxCompressedLength();if(DO?(TO=new Uint8Array(gO),QO=LO.compressToBuffer(TO)):MO?(TO=new ArrayBuffer(gO),uO=new Uint8Array(TO),QO=LO.compressToBuffer(uO)):(TO=Buffer.alloc(gO),QO=LO.compressToBuffer(TO)),!TO.slice){var zO=new Uint8Array(Array.prototype.slice.call(TO,0,QO));if(DO)return zO;if(MO)return zO.buffer;throw new Error("Not implemented")}return TO.slice(0,QO)}},16:(OO,DO)=>{var MO=new Array(15);function TO(OO,DO){return 506832829*OO>>>DO}function SO(OO,DO){return OO[DO]+(OO[DO+1]<<8)+(OO[DO+2]<<16)+(OO[DO+3]<<24)}function HO(OO,DO,MO){return OO[DO]===OO[MO]&&OO[DO+1]===OO[MO+1]&&OO[DO+2]===OO[MO+2]&&OO[DO+3]===OO[MO+3]}function IO(OO,DO,MO,TO,SO){return MO<=60?(TO[SO]=MO-1<<2,SO+=1):MO<256?(TO[SO]=240,TO[SO+1]=MO-1,SO+=2):(TO[SO]=244,TO[SO+1]=MO-1&255,TO[SO+2]=MO-1>>>8,SO+=3),function(OO,DO,MO,TO,SO){var HO;for(HO=0;HO<SO;HO++)MO[TO+HO]=OO[DO+HO]}(OO,DO,TO,SO,MO),SO+MO}function uO(OO,DO,MO,TO){return TO<12&&MO<2048?(OO[DO]=1+(TO-4<<2)+(MO>>>8<<5),OO[DO+1]=255&MO,DO+2):(OO[DO]=2+(TO-1<<2),OO[DO+1]=255&MO,OO[DO+2]=MO>>>8,DO+3)}function kO(OO,DO,MO,TO){for(;TO>=68;)DO=uO(OO,DO,MO,64),TO-=64;return TO>64&&(DO=uO(OO,DO,MO,60),TO-=60),uO(OO,DO,MO,TO)}function aO(OO,DO,uO,aO,QO){for(var LO=1;1<<LO<=uO&&LO<=14;)LO+=1;var gO=32-(LO-=1);"undefined"===typeof MO[LO]&&(MO[LO]=new Uint16Array(1<<LO));var zO,EO=MO[LO];for(zO=0;zO<EO.length;zO++)EO[zO]=0;var PO,xO,XO,pO,wO,CO,ZO,KO,UO,sO,AO=DO+uO,RO=DO,jO=DO,eO=!0;if(uO>=15)for(PO=AO-15,XO=TO(SO(OO,DO+=1),gO);eO;){CO=32,pO=DO;do{if(xO=XO,ZO=CO>>>5,CO+=1,pO=(DO=pO)+ZO,DO>PO){eO=!1;break}XO=TO(SO(OO,pO),gO),wO=RO+EO[xO],EO[xO]=DO-RO}while(!HO(OO,DO,wO));if(!eO)break;QO=IO(OO,jO,DO-jO,aO,QO);do{for(KO=DO,UO=4;DO+UO<AO&&OO[DO+UO]===OO[wO+UO];)UO+=1;if(DO+=UO,QO=kO(aO,QO,KO-wO,UO),jO=DO,DO>=PO){eO=!1;break}EO[TO(SO(OO,DO-1),gO)]=DO-1-RO,wO=RO+EO[sO=TO(SO(OO,DO),gO)],EO[sO]=DO-RO}while(HO(OO,DO,wO));if(!eO)break;XO=TO(SO(OO,DO+=1),gO)}return jO<AO&&(QO=IO(OO,jO,AO-jO,aO,QO)),QO}function QO(OO){this.array=OO}QO.prototype.maxCompressedLength=function(){var OO=this.array.length;return 32+OO+Math.floor(OO/6)},QO.prototype.compressToBuffer=function(OO){var DO,MO=this.array,TO=MO.length,SO=0,HO=0;for(HO=function(OO,DO,MO){do{DO[MO]=127&OO,(OO>>>=7)>0&&(DO[MO]+=128),MO+=1}while(OO>0);return MO}(TO,OO,HO);SO<TO;)HO=aO(MO,SO,DO=Math.min(TO-SO,65536),OO,HO),SO+=DO;return HO},DO.b=QO},14:(OO,DO)=>{var MO=[0,255,65535,16777215,4294967295];function TO(OO,DO,MO,TO,SO){var HO;for(HO=0;HO<SO;HO++)MO[TO+HO]=OO[DO+HO]}function SO(OO,DO,MO,TO){var SO;for(SO=0;SO<TO;SO++)OO[DO+SO]=OO[DO-MO+SO]}function HO(OO){this.array=OO,this.pos=0}HO.prototype.readUncompressedLength=function(){for(var OO,DO,MO=0,TO=0;TO<32&&this.pos<this.array.length;){if(OO=this.array[this.pos],this.pos+=1,(DO=127&OO)<<TO>>>TO!==DO)return-1;if(MO|=DO<<TO,OO<128)return MO;TO+=7}return-1},HO.prototype.uncompressToBuffer=function(OO){for(var DO,HO,IO,uO,kO=this.array,aO=kO.length,QO=this.pos,LO=0;QO<kO.length;)if(DO=kO[QO],QO+=1,0===(3&DO)){if((HO=1+(DO>>>2))>60){if(QO+3>=aO)return!1;IO=HO-60,HO=1+((HO=kO[QO]+(kO[QO+1]<<8)+(kO[QO+2]<<16)+(kO[QO+3]<<24))&MO[IO]),QO+=IO}if(QO+HO>aO)return!1;TO(kO,QO,OO,LO,HO),QO+=HO,LO+=HO}else{switch(3&DO){case 1:HO=4+(DO>>>2&7),uO=kO[QO]+(DO>>>5<<8),QO+=1;break;case 2:if(QO+1>=aO)return!1;HO=1+(DO>>>2),uO=kO[QO]+(kO[QO+1]<<8),QO+=2;break;case 3:if(QO+3>=aO)return!1;HO=1+(DO>>>2),uO=kO[QO]+(kO[QO+1]<<8)+(kO[QO+2]<<16)+(kO[QO+3]<<24),QO+=4}if(0===uO||uO>LO)return!1;SO(OO,LO,uO,HO),LO+=HO}return!0},DO.d=HO}},DO={};var MO=function MO(TO){var SO=DO[TO];if(void 0!==SO)return SO.exports;var HO=DO[TO]={exports:{}};return OO[TO](HO,HO.exports,MO),HO.exports}(10);function TO(OO){const DO=(new TextEncoder).encode(OO);return{bytes:(0,MO.e)(DO),inflatedBytes:DO.byteLength}}const SO=self;self.onmessage=OO=>{const{id:DO,text:MO}=OO.data,HO={id:DO,...TO(MO)};SO.postMessage(HO,[HO.bytes.buffer])}})();', "Worker", void 0, MO.p + "replayDomChunk.worker.3a0006f5.worker.js")
    }
    class IO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = OO, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(OO) {
        return new Promise(((DO, MO) => {
          var TO;
          const SO = null !== (TO = this.worker) && void 0 !== TO ? TO : this.start();
          if (null === SO) return void MO(this.failure);
          const HO = this.nextId++;
          this.waiting.set(HO, {
            resolve: DO,
            reject: MO
          });
          const IO = {
            id: HO,
            text: OO
          };
          SO.postMessage(IO), this.watchdog ??= this.startWatchdog()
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
          this.worker = new HO
        } catch (OO) {
          return this.broke(`didn't start: ${String(OO)}`), null
        }
        return this.worker.onmessage = OO => {
          const {
            id: DO,
            bytes: MO,
            inflatedBytes: TO
          } = OO.data, SO = this.waiting.get(DO);
          this.waiting.delete(DO), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === SO || void 0 === SO || SO.resolve({
            bytes: MO,
            inflatedBytes: TO
          })
        }, this.worker.onerror = OO => {
          this.broke(OO.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const OO = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - OO > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(OO) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${OO}`), this.fail(new Error(`page recording worker failed: ${OO}`))
      }
      fail(OO) {
        var DO;
        this.failure ??= OO, this.stopWatchdog(), null === (DO = this.worker) || void 0 === DO || DO.terminate(), this.worker = null;
        for (const {
            reject: MO
          }
          of this.waiting.values()) MO(OO);
        this.waiting.clear()
      }
    }
  },
  42465: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO
    });
    var TO = MO(42469);

    function SO(OO) {
      const DO = (new TextEncoder).encode(OO);
      return {
        bytes: (0, TO.e)(DO),
        inflatedBytes: DO.byteLength
      }
    }
  },
  42485: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    const TO = 20;
    let SO = Date.now() - performance.now();

    function HO() {
      const OO = performance.now(),
        DO = Date.now();
      return Math.abs(DO - (OO + SO)) > TO && (SO = DO - OO), OO + SO
    }
  },
  42493: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO
    });
    var TO = MO(42501),
      SO = MO(42505),
      HO = MO(1501);

    function IO() {
      return {
        segmentUploadUrl: `${HO.clientSideServerUrls.indexUrl}${TO.k}`,
        manifestUrl: `${HO.clientSideServerUrls.indexUrl}${TO.g}`,
        timeline: {
          url: `${HO.clientSideServerUrls.indexUrl}${SO.j}`,
          maxEvents: SO.e,
          maxBodyBytes: SO.c
        }
      }
    }
  },
  42509: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO,
      f: () => IO,
      i: () => HO
    });
    var TO = MO(2198);
    const SO = 32768;

    function HO(OO) {
      return (new TextEncoder).encode(OO).byteLength
    }
    const IO = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(OO, DO, MO, SO, HO) {
        if (this.inFlightBytes + MO > 49152) return await fetch(OO, DO);
        this.inFlightBytes += MO, this.countLabel(SO, 1), null === HO || void 0 === HO || HO(!0);
        const IO = () => {
          this.inFlightBytes -= MO, this.countLabel(SO, -1)
        };
        let uO;
        try {
          uO = await fetch(OO, {
            ...DO,
            keepalive: !0
          })
        } catch (aO) {
          var kO;
          if (IO(), null !== (kO = DO.signal) && void 0 !== kO && kO.aborted || (0, TO.d)()) throw aO;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", aO), null === HO || void 0 === HO || HO(!1), await fetch(OO, DO)
        }
        return IO(), uO
      }
      isInFlight(OO) {
        var DO;
        return (null !== (DO = this.inFlightLabels.get(OO)) && void 0 !== DO ? DO : 0) > 0
      }
      sendBeacon(OO, DO) {
        const MO = HO(DO);
        return !(this.inFlightBytes + MO > 57344) && this.beaconSent(navigator.sendBeacon(OO, new Blob([DO], {
          type: "text/plain"
        })), MO)
      }
      sendUploadBeacon(OO, DO, MO) {
        return !(this.inFlightBytes + MO > 40960) && this.beaconSent(navigator.sendBeacon(OO, DO), MO)
      }
      countLabel(OO, DO) {
        var MO;
        void 0 !== OO && this.inFlightLabels.set(OO, (null !== (MO = this.inFlightLabels.get(OO)) && void 0 !== MO ? MO : 0) + DO)
      }
      beaconSent(OO, DO) {
        return OO && (this.inFlightBytes += DO, setTimeout((() => {
          this.inFlightBytes -= DO
        }), 1e4)), OO
      }
    }
  },
  42514: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(42509),
      SO = MO(1520);
    const HO = 6e4;
    async function IO(OO, DO) {
      const MO = JSON.stringify(DO);
      try {
        const DO = await TO.f.fetch(OO, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: MO,
          signal: (0, SO.A)(HO)
        }, (0, TO.i)(MO));
        return await async function(OO) {
          if (!OO.ok) return 413 === OO.status ? "refused" : "retryLater";
          const DO = await OO.json();
          return "rejected" in DO ? (console.warn(`Session replay manifest refused: ${DO.reason}`), DO.retryable ? "retryLater" : "refused") : "uploaded"
        }(DO)
      } catch (IO) {
        return console.warn("Session replay manifest upload failed.", IO), "retryLater"
      }
    }
  },
  42519: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      e: () => kO
    });
    var TO = MO(42509);
    const SO = 16384,
      HO = 100,
      IO = (0, TO.i)(',"domSegments":[]');

    function uO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : SO;
      const {
        domSegments: uO,
        ...kO
      } = OO.manifest, aO = () => ({
        ...OO,
        manifest: {
          ...kO,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), QO = (0, TO.i)(JSON.stringify(aO())), LO = [];
      let gO = {
          request: aO(),
          items: []
        },
        zO = QO;
      const EO = (OO, DO) => {
          var MO;
          return "domSegments" === DO ? null !== (MO = OO.manifest.domSegments) && void 0 !== MO ? MO : [] : "creatorGrants" === DO ? OO.creatorGrants : OO.manifest[DO]
        },
        PO = (OO, DO, MO) => MO + (OO.length > 0 ? 1 : "domSegments" === DO.list ? IO : 0);
      for (const SO of DO) {
        const OO = (0, TO.i)(JSON.stringify(SO.value));
        let DO = EO(gO.request, SO.list);
        gO.items.length > 0 && (zO + PO(DO, SO, OO) > MO || DO.length >= HO) && (LO.push(gO), gO = {
          request: aO(),
          items: []
        }, zO = QO, DO = EO(gO.request, SO.list)), zO += PO(DO, SO, OO), "domSegments" === SO.list && (gO.request.manifest.domSegments = DO), DO.push(SO.value), gO.items.push(SO)
      }
      return LO.push(gO), LO
    }

    function kO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SO;
      return uO(OO, function(OO) {
        var DO;
        return [...OO.creatorGrants.map((OO => ({
          list: "creatorGrants",
          value: OO
        }))), ...OO.manifest.games.map((OO => ({
          list: "games",
          value: OO
        }))), ...OO.manifest.videoSegments.map((OO => ({
          list: "videoSegments",
          value: OO
        }))), ...OO.manifest.telemetrySegments.map((OO => ({
          list: "telemetrySegments",
          value: OO
        }))), ...(null !== (DO = OO.manifest.domSegments) && void 0 !== DO ? DO : []).map((OO => ({
          list: "domSegments",
          value: OO
        })))]
      }(OO), DO).map((OO => {
        let {
          request: DO
        } = OO;
        return DO
      }))
    }
  },
  42527: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO
    });
    class TO extends Error {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(OO), this.status = DO, this.storageCode = MO
      }
    }
  },
  42505: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO,
      e: () => HO,
      f: () => IO,
      h: () => uO,
      j: () => TO
    });
    const TO = "/index/replay/timeline",
      SO = 102400,
      HO = 100,
      IO = 64,
      uO = 32768
  },
  42501: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      d: () => kO,
      g: () => SO,
      j: () => HO,
      k: () => TO,
      n: () => IO
    });
    const TO = "/index/replay/segment-upload-url",
      SO = "/index/replay/manifest";
    const HO = 65536;

    function IO(OO) {
      return {
        count: Math.ceil(OO.segmentDurationMs / OO.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * OO.bitrate / 8 * (OO.partDurationMs / 1e3)) + 32768
      }
    }
    const uO = 24576,
      kO = (Math.ceil(uO / 3), 432e5)
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);