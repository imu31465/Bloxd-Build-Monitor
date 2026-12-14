export const id = 315;
export const ids = [315];
export const modules = {
  42165: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => yY
    });
    var lY = bY(6987);
    const HY = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function vY(YY) {
      return new Promise(((QY, bY) => {
        YY.onsuccess = () => {
          QY(YY.result)
        }, YY.onerror = () => {
          bY(YY.error)
        }
      }))
    }

    function qY(YY) {
      return new Promise(((QY, bY) => {
        YY.oncomplete = () => {
          QY()
        }, YY.onerror = () => {
          bY(YY.error)
        }, YY.onabort = () => {
          var QY;
          bY(null !== (QY = YY.error) && void 0 !== QY ? QY : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function BY(YY) {
      return IDBKeyRange.bound([YY], [YY, []])
    }

    function VY(YY, QY) {
      return IDBKeyRange.bound([YY, QY], [YY, QY, []])
    }
    class yY {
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
      putRecording(YY) {
        this.write(["recordings"], (QY => {
          QY.objectStore("recordings").put(YY)
        }))
      }
      putVideoSequence(YY, QY, bY) {
        this.write(["recordings", "videoSequences"], (lY => {
          lY.objectStore("recordings").put(YY), lY.objectStore("videoSequences").put({
            recordingId: YY.recordingId,
            segmentId: QY,
            sequence: bY
          })
        }))
      }
      appendVideo(YY, QY) {
        this.write(["videoHeaders", "videoChunks"], (bY => {
          bY.objectStore("videoHeaders").put(YY);
          const lY = bY.objectStore("videoChunks");
          for (const YY of QY) lY.put(YY)
        }))
      }
      putVideoProgress(YY, QY) {
        this.write(["videoProgress", "videoChunks"], (bY => {
          if (bY.objectStore("videoProgress").put(YY), QY > 0) {
            const {
              recordingId: lY,
              segmentId: HY
            } = YY;
            bY.objectStore("videoChunks").delete(IDBKeyRange.bound([lY, HY, 0], [lY, HY, QY], !1, !0))
          }
        }))
      }
      removeVideoChunks(YY, QY) {
        this.write(["videoChunks"], (bY => {
          bY.objectStore("videoChunks").delete(VY(YY, QY))
        }))
      }
      removeVideo(YY, QY) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (bY => {
          bY.objectStore("videoHeaders").delete([YY, QY]), bY.objectStore("videoChunks").delete(VY(YY, QY)), bY.objectStore("videoSequences").delete([YY, QY]), bY.objectStore("videoProgress").delete([YY, QY])
        }))
      }
      putTelemetry(YY) {
        this.write(["telemetry"], (QY => {
          QY.objectStore("telemetry").put(YY)
        }))
      }
      removeTelemetry(YY, QY) {
        this.write(["telemetry"], (bY => {
          bY.objectStore("telemetry").delete([YY, QY])
        }))
      }
      putDom(YY) {
        this.write(["dom"], (QY => {
          QY.objectStore("dom").put(YY)
        }))
      }
      queueDom(YY, QY, bY) {
        this.write(["recordings", "dom", "domTail"], (lY => {
          lY.objectStore("recordings").put(YY), lY.objectStore("dom").put(QY), lY.objectStore("domTail").delete(VY(QY.recordingId, bY))
        }), (lY => {
          console.warn(`Session replay couldn't journal page recording chunk ${QY.sequence}; a closing tab may lose it.`, lY), this.write(["recordings", "domTail"], (lY => {
            lY.objectStore("recordings").put(YY), lY.objectStore("domTail").delete(VY(QY.recordingId, bY))
          }))
        }))
      }
      putDomTail(YY) {
        this.tailRecordings.add(YY.recordingId), this.write(["domTail"], (QY => {
          QY.objectStore("domTail").put(YY)
        }))
      }
      removeDomTail(YY, QY) {
        this.write(["domTail"], (bY => {
          bY.objectStore("domTail").delete(VY(YY, QY))
        }))
      }
      removeDom(YY, QY) {
        this.write(["dom"], (bY => {
          bY.objectStore("dom").delete([YY, QY])
        }))
      }
      putTimeline(YY) {
        this.write(["timeline"], (QY => {
          QY.objectStore("timeline").put(YY)
        }))
      }
      removeTimeline(YY, QY) {
        0 !== QY.length && this.write(["timeline"], (bY => {
          const lY = bY.objectStore("timeline");
          for (const HY of QY) lY.delete([YY, HY])
        }))
      }
      async listRecordings() {
        const YY = await this.open();
        return await vY(YY.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(YY) {
        const QY = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          bY = BY(YY.recordingId),
          lY = YY => vY(QY.objectStore(YY).getAll(bY)),
          [HY, qY, VY, yY, pY, ZY, fY, CY] = await Promise.all([lY("videoHeaders"), lY("videoChunks"), lY("videoSequences"), lY("videoProgress"), lY("telemetry"), lY("dom"), lY("domTail"), lY("timeline")]);
        return {
          recording: YY,
          telemetry: pY,
          dom: ZY,
          domTails: fY,
          timeline: CY,
          video: HY.map((YY => {
            var QY, bY, lY;
            return {
              header: YY,
              sequence: null !== (QY = null === (bY = VY.find((QY => QY.segmentId === YY.segmentId))) || void 0 === bY ? void 0 : bY.sequence) && void 0 !== QY ? QY : null,
              progress: null !== (lY = yY.find((QY => QY.segmentId === YY.segmentId))) && void 0 !== lY ? lY : null,
              chunks: qY.filter((QY => QY.segmentId === YY.segmentId))
            }
          }))
        }
      }
      async deleteRecording(YY) {
        const QY = (await this.open()).transaction([...HY], "readwrite");
        QY.objectStore("recordings").delete(YY);
        for (const bY of HY.slice(1)) QY.objectStore(bY).delete(BY(YY));
        await qY(QY)
      }
      async forgetSent(YY, QY) {
        const bY = (await this.open()).transaction([...HY], "readwrite"),
          {
            recordingId: lY
          } = YY;
        bY.objectStore("recordings").put(YY);
        for (const HY of QY.videoSegmentIds) bY.objectStore("videoHeaders").delete([lY, HY]), bY.objectStore("videoChunks").delete(VY(lY, HY)), bY.objectStore("videoSequences").delete([lY, HY]), bY.objectStore("videoProgress").delete([lY, HY]);
        for (const HY of QY.telemetrySequences) bY.objectStore("telemetry").delete([lY, HY]);
        for (const HY of QY.domSequences) bY.objectStore("dom").delete([lY, HY]);
        for (const HY of QY.domTailChunks) bY.objectStore("domTail").delete(VY(lY, HY));
        for (const HY of QY.timelineUuids) bY.objectStore("timeline").delete([lY, HY]);
        await qY(bY)
      }
      write(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : YY => {
          this.fail(YY)
        };
        if (this.failed) return;
        const lY = lY => {
          try {
            var HY;
            const vY = lY.transaction(YY, "readwrite");
            QY(vY), null === (HY = vY.commit) || void 0 === HY || HY.call(vY), qY(vY).catch(bY)
          } catch (vY) {
            bY(vY)
          }
        };
        null === this.db ? this.open().then(lY, (YY => {
          this.fail(YY)
        })) : lY(this.db)
      }
      fail(YY) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", YY), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const YY = YY => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", YY)
        };
        try {
          const QY = this.db.transaction(["domTail"], "readwrite");
          for (const YY of this.tailRecordings) QY.objectStore("domTail").delete(BY(YY));
          qY(QY).catch(YY)
        } catch (QY) {
          YY(QY)
        }
      }
      open() {
        return this.opening ??= new Promise(((YY, QY) => {
          const bY = indexedDB.open(lY.i, 5);
          bY.onupgradeneeded = YY => {
            const QY = bY.result;
            YY.oldVersion < 1 && (QY.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), QY.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), QY.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), QY.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), QY.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), YY.oldVersion < 2 && QY.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), YY.oldVersion < 3 && QY.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), YY.oldVersion < 4 && QY.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), QY.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let HY = !1;
          bY.onblocked = () => {
            HY = !0, QY(new Error("An older tab holds the upload journal at an earlier version"))
          }, bY.onsuccess = () => {
            HY ? bY.result.close() : (this.db = bY.result, this.db.onversionchange = () => {
              var YY;
              this.dropTails(), null === (YY = this.db) || void 0 === YY || YY.close(), this.db = null, this.opening = null
            }, YY(bY.result))
          }, bY.onerror = () => {
            QY(bY.error)
          }
        })), this.opening
      }
    }
  },
  42130: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      g: () => vY,
      j: () => BY
    });
    var lY = bY(42116);
    const HY = new TextEncoder;

    function vY(YY, QY) {
      return new Blob([HY.encode(`${JSON.stringify(YY)}\n`), QY], {
        type: "text/plain"
      })
    }
    class qY {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = YY, this.relay = QY, this.nowMs = bY, this.refused = !1, this.skipUntilMs = 0
      }
      async send(YY, QY, bY, HY, qY) {
        if (this.goesDirect(QY, bY)) return null;
        const BY = vY({
            token: this.token,
            contentType: bY,
            target: YY
          }, QY),
          VY = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: BY,
            signal: HY
          };
        let yY;
        try {
          const YY = QY.byteLength <= lY.d ? await lY.f.fetch(this.relay.url, VY, BY.size, bY) : await fetch(this.relay.url, VY);
          if (!YY.ok) throw new Error(`HTTP ${YY.status}`);
          if (yY = await YY.json(), "refused" !== yY.outcome && ("forwarded" !== yY.outcome || !Number.isInteger(yY.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(yY)}`)
        } catch (pY) {
          if (!0 === (null === qY || void 0 === qY ? void 0 : qY.aborted)) throw pY;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", pY), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === yY.outcome ? (console.info(`Session replay's part joiner refused to relay (${yY.reason}); uploading straight to storage.`), this.refused = !0, null) : yY.status
      }
      beacon(YY, QY, bY, lY) {
        if (this.goesDirect(QY, bY)) return null;
        const HY = vY({
          token: this.token,
          contentType: bY,
          target: YY
        }, QY);
        return lY.sendUploadBeacon(this.relay.url, HY, HY.size)
      }
      goesDirect(YY, QY) {
        return this.refused || this.nowMs() < this.skipUntilMs || YY.byteLength > this.relay.maxBytes || "video/mp4" === QY
      }
    }

    function BY(YY) {
      return void 0 === (null === YY || void 0 === YY ? void 0 : YY.relay) ? null : new qY(YY.token, YY.relay)
    }
    class VY {
      constructor() {
        this.relays = new Map
      }
      for (YY) {
        let QY = this.relays.get(YY.recordingId);
        return void 0 === QY && (QY = BY(YY.partJoiner), this.relays.set(YY.recordingId, QY)), QY
      }
    }
  },
  42146: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => oY,
      i: () => CY,
      j: () => VY
    });
    var lY = bY(42116),
      HY = bY(1538),
      vY = bY(42137);
    const qY = 1024;

    function BY(YY) {
      return 6e4 + Math.ceil(YY / 16384 * 1e3)
    }

    function VY(YY, QY, bY) {
      const HY = new FormData;
      let vY = QY.byteLength + qY;
      for (const [qY, BY] of Object.entries(YY.fields)) HY.append(qY, BY), vY += (0, lY.g)(qY) + (0, lY.g)(BY);
      return HY.append("file", new Blob([QY], {
        type: bY
      })), {
        form: HY,
        byteLength: vY
      }
    }

    function yY(YY, QY, bY) {
      return new vY.e(`Segment ${YY} failed with ${QY}${null===bY?"":` (${bY})`}`, QY, bY)
    }

    function pY(YY) {
      if (YY < 200 || YY > 299) throw yY("POST", YY, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function ZY(YY, QY) {
      if ((YY < 200 || YY > 299) && (!QY || 412 !== YY)) throw yY("PUT", YY, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function fY(YY) {
      var QY, bY;
      if (YY.ok) return null;
      let lY;
      try {
        lY = await YY.text()
      } catch (HY) {
        return console.warn("Session replay couldn't read storage's error answer", HY), null
      }
      return null !== (QY = null === (bY = /<Code>([^<]+)<\/Code>/.exec(lY)) || void 0 === bY ? void 0 : bY[1]) && void 0 !== QY ? QY : null
    }
    class CY {
      constructor(YY) {
        var QY;
        let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = YY, this.deadline = void 0, this.relay = void 0, this.deadline = bY.deadline, this.relay = null !== (QY = bY.relay) && void 0 !== QY ? QY : null
      }
      requestPutUrl(YY) {
        return this.presign(YY)
      }
      requestPostTargets(YY) {
        return this.presign(YY)
      }
      async presign(YY) {
        const QY = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(YY),
          signal: this.signal(6e4)
        });
        if (!QY.ok) throw new vY.e(`Segment presign failed with ${QY.status}`, QY.status);
        return await QY.json()
      }
      async put(YY, QY, bY, HY) {
        const vY = await this.sendThroughRelay({
          method: "PUT",
          url: YY,
          ifNoneMatch: HY
        }, QY, bY);
        if (null !== vY) return void ZY(vY, HY);
        const qY = {
            method: "PUT",
            headers: {
              "Content-Type": bY,
              ...HY ? {
                "If-None-Match": "*"
              } : {}
            },
            body: QY,
            signal: this.signal(BY(QY.byteLength))
          },
          VY = QY.byteLength <= lY.d ? await lY.f.fetch(YY, qY, QY.byteLength, bY) : await fetch(YY, qY);
        ZY(VY.status, HY, await fY(VY))
      }
      async post(YY, QY, bY) {
        const HY = await this.sendThroughRelay({
          method: "POST",
          url: YY.url,
          fields: YY.fields
        }, QY, bY);
        if (null !== HY) return void pY(HY);
        const {
          form: vY,
          byteLength: qY
        } = VY(YY, QY, bY), yY = {
          method: "POST",
          body: vY,
          signal: this.signal(BY(qY))
        }, ZY = qY <= lY.d ? await lY.f.fetch(YY.url, yY, qY, bY) : await fetch(YY.url, yY);
        pY(ZY.status, await fY(ZY))
      }
      async sendThroughRelay(YY, QY, bY) {
        return null === this.relay ? null : await this.relay.send(YY, QY, bY, this.signal(BY(QY.byteLength)), this.deadline)
      }
      signal(YY) {
        const QY = (0, HY.q)(YY);
        return void 0 === this.deadline ? QY : (0, HY.i)([this.deadline, QY])
      }
    }
    class oY {
      async requestPutUrl(YY) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(YY) {
        return {
          targets: Array.from({
            length: YY.parts.count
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
  42080: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY
    });
    var lY = bY(40798),
      HY = bY.n(lY);

    function vY() {
      return HY()('(()=>{var YY={4:(YY,QY,bY)=>{function lY(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function HY(YY){return YY instanceof Uint8Array&&(!lY()||!Buffer.isBuffer(YY))}function vY(YY){return YY instanceof ArrayBuffer}function qY(YY){return!!lY()&&Buffer.isBuffer(YY)}var BY=bY(6).b,VY=bY(13).c,yY="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";QY.c=function(YY){if(!HY(YY)&&!vY(YY)&&!qY(YY))throw new TypeError(yY);var QY=!1,bY=!1;HY(YY)?QY=!0:vY(YY)&&(bY=!0,YY=new Uint8Array(YY));var lY,BY,pY,ZY=new VY(YY),fY=ZY.maxCompressedLength();if(QY?(lY=new Uint8Array(fY),pY=ZY.compressToBuffer(lY)):bY?(lY=new ArrayBuffer(fY),BY=new Uint8Array(lY),pY=ZY.compressToBuffer(BY)):(lY=Buffer.alloc(fY),pY=ZY.compressToBuffer(lY)),!lY.slice){var CY=new Uint8Array(Array.prototype.slice.call(lY,0,pY));if(QY)return CY;if(bY)return CY.buffer;throw new Error("Not implemented")}return lY.slice(0,pY)}},13:(YY,QY)=>{var bY=new Array(15);function lY(YY,QY){return 506832829*YY>>>QY}function HY(YY,QY){return YY[QY]+(YY[QY+1]<<8)+(YY[QY+2]<<16)+(YY[QY+3]<<24)}function vY(YY,QY,bY){return YY[QY]===YY[bY]&&YY[QY+1]===YY[bY+1]&&YY[QY+2]===YY[bY+2]&&YY[QY+3]===YY[bY+3]}function qY(YY,QY,bY,lY,HY){return bY<=60?(lY[HY]=bY-1<<2,HY+=1):bY<256?(lY[HY]=240,lY[HY+1]=bY-1,HY+=2):(lY[HY]=244,lY[HY+1]=bY-1&255,lY[HY+2]=bY-1>>>8,HY+=3),function(YY,QY,bY,lY,HY){var vY;for(vY=0;vY<HY;vY++)bY[lY+vY]=YY[QY+vY]}(YY,QY,lY,HY,bY),HY+bY}function BY(YY,QY,bY,lY){return lY<12&&bY<2048?(YY[QY]=1+(lY-4<<2)+(bY>>>8<<5),YY[QY+1]=255&bY,QY+2):(YY[QY]=2+(lY-1<<2),YY[QY+1]=255&bY,YY[QY+2]=bY>>>8,QY+3)}function VY(YY,QY,bY,lY){for(;lY>=68;)QY=BY(YY,QY,bY,64),lY-=64;return lY>64&&(QY=BY(YY,QY,bY,60),lY-=60),BY(YY,QY,bY,lY)}function yY(YY,QY,BY,yY,pY){for(var ZY=1;1<<ZY<=BY&&ZY<=14;)ZY+=1;var fY=32-(ZY-=1);"undefined"===typeof bY[ZY]&&(bY[ZY]=new Uint16Array(1<<ZY));var CY,oY=bY[ZY];for(CY=0;CY<oY.length;CY++)oY[CY]=0;var FY,xY,KY,eY,DY,GY,AY,LY,mY,PY,rY=QY+BY,jY=QY,cY=QY,hY=!0;if(BY>=15)for(FY=rY-15,KY=lY(HY(YY,QY+=1),fY);hY;){GY=32,eY=QY;do{if(xY=KY,AY=GY>>>5,GY+=1,eY=(QY=eY)+AY,QY>FY){hY=!1;break}KY=lY(HY(YY,eY),fY),DY=jY+oY[xY],oY[xY]=QY-jY}while(!vY(YY,QY,DY));if(!hY)break;pY=qY(YY,cY,QY-cY,yY,pY);do{for(LY=QY,mY=4;QY+mY<rY&&YY[QY+mY]===YY[DY+mY];)mY+=1;if(QY+=mY,pY=VY(yY,pY,LY-DY,mY),cY=QY,QY>=FY){hY=!1;break}oY[lY(HY(YY,QY-1),fY)]=QY-1-jY,DY=jY+oY[PY=lY(HY(YY,QY),fY)],oY[PY]=QY-jY}while(vY(YY,QY,DY));if(!hY)break;KY=lY(HY(YY,QY+=1),fY)}return cY<rY&&(pY=qY(YY,cY,rY-cY,yY,pY)),pY}function pY(YY){this.array=YY}pY.prototype.maxCompressedLength=function(){var YY=this.array.length;return 32+YY+Math.floor(YY/6)},pY.prototype.compressToBuffer=function(YY){var QY,bY=this.array,lY=bY.length,HY=0,vY=0;for(vY=function(YY,QY,bY){do{QY[bY]=127&YY,(YY>>>=7)>0&&(QY[bY]+=128),bY+=1}while(YY>0);return bY}(lY,YY,vY);HY<lY;)vY=yY(bY,HY,QY=Math.min(lY-HY,65536),YY,vY),HY+=QY;return vY},QY.c=pY},6:(YY,QY)=>{var bY=[0,255,65535,16777215,4294967295];function lY(YY,QY,bY,lY,HY){var vY;for(vY=0;vY<HY;vY++)bY[lY+vY]=YY[QY+vY]}function HY(YY,QY,bY,lY){var HY;for(HY=0;HY<lY;HY++)YY[QY+HY]=YY[QY-bY+HY]}function vY(YY){this.array=YY,this.pos=0}vY.prototype.readUncompressedLength=function(){for(var YY,QY,bY=0,lY=0;lY<32&&this.pos<this.array.length;){if(YY=this.array[this.pos],this.pos+=1,(QY=127&YY)<<lY>>>lY!==QY)return-1;if(bY|=QY<<lY,YY<128)return bY;lY+=7}return-1},vY.prototype.uncompressToBuffer=function(YY){for(var QY,vY,qY,BY,VY=this.array,yY=VY.length,pY=this.pos,ZY=0;pY<VY.length;)if(QY=VY[pY],pY+=1,0===(3&QY)){if((vY=1+(QY>>>2))>60){if(pY+3>=yY)return!1;qY=vY-60,vY=1+((vY=VY[pY]+(VY[pY+1]<<8)+(VY[pY+2]<<16)+(VY[pY+3]<<24))&bY[qY]),pY+=qY}if(pY+vY>yY)return!1;lY(VY,pY,YY,ZY,vY),pY+=vY,ZY+=vY}else{switch(3&QY){case 1:vY=4+(QY>>>2&7),BY=VY[pY]+(QY>>>5<<8),pY+=1;break;case 2:if(pY+1>=yY)return!1;vY=1+(QY>>>2),BY=VY[pY]+(VY[pY+1]<<8),pY+=2;break;case 3:if(pY+3>=yY)return!1;vY=1+(QY>>>2),BY=VY[pY]+(VY[pY+1]<<8)+(VY[pY+2]<<16)+(VY[pY+3]<<24),pY+=4}if(0===BY||BY>ZY)return!1;HY(YY,ZY,BY,vY),ZY+=vY}return!0},QY.b=vY}},QY={};var bY=function bY(lY){var HY=QY[lY];if(void 0!==HY)return HY.exports;var vY=QY[lY]={exports:{}};return YY[lY](vY,vY.exports,bY),vY.exports}(4);function lY(YY){const QY=(new TextEncoder).encode(YY);return{bytes:(0,bY.c)(QY),inflatedBytes:QY.byteLength}}const HY=self;self.onmessage=YY=>{const{id:QY,text:bY}=YY.data,vY={id:QY,...lY(bY)};HY.postMessage(vY,[vY.bytes.buffer])}})();', "Worker", void 0, bY.p + "replayDomChunk.worker.f5d6d9c5.worker.js")
    }
    class qY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = YY, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(YY) {
        return new Promise(((QY, bY) => {
          var lY;
          const HY = null !== (lY = this.worker) && void 0 !== lY ? lY : this.start();
          if (null === HY) return void bY(this.failure);
          const vY = this.nextId++;
          this.waiting.set(vY, {
            resolve: QY,
            reject: bY
          });
          const qY = {
            id: vY,
            text: YY
          };
          HY.postMessage(qY), this.watchdog ??= this.startWatchdog()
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
          this.worker = new vY
        } catch (YY) {
          return this.broke(`didn't start: ${String(YY)}`), null
        }
        return this.worker.onmessage = YY => {
          const {
            id: QY,
            bytes: bY,
            inflatedBytes: lY
          } = YY.data, HY = this.waiting.get(QY);
          this.waiting.delete(QY), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === HY || void 0 === HY || HY.resolve({
            bytes: bY,
            inflatedBytes: lY
          })
        }, this.worker.onerror = YY => {
          this.broke(YY.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const YY = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - YY > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(YY) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${YY}`), this.fail(new Error(`page recording worker failed: ${YY}`))
      }
      fail(YY) {
        var QY;
        this.failure ??= YY, this.stopWatchdog(), null === (QY = this.worker) || void 0 === QY || QY.terminate(), this.worker = null;
        for (const {
            reject: bY
          }
          of this.waiting.values()) bY(YY);
        this.waiting.clear()
      }
    }
  },
  42059: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY
    });
    var lY = bY(42065);

    function HY(YY) {
      const QY = (new TextEncoder).encode(YY);
      return {
        bytes: (0, lY.d)(QY),
        inflatedBytes: QY.byteLength
      }
    }
  },
  42085: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY
    });
    const lY = 20;
    let HY = Date.now() - performance.now();

    function vY() {
      const YY = performance.now(),
        QY = Date.now();
      return Math.abs(QY - (YY + HY)) > lY && (HY = QY - YY), YY + HY
    }
  },
  42094: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY
    });
    var lY = bY(42102),
      HY = bY(42107),
      vY = bY(1521);

    function qY() {
      return {
        segmentUploadUrl: `${vY.clientSideServerUrls.indexUrl}${lY.i}`,
        manifestUrl: `${vY.clientSideServerUrls.indexUrl}${lY.g}`,
        timeline: {
          url: `${vY.clientSideServerUrls.indexUrl}${HY.m}`,
          maxEvents: HY.g,
          maxBodyBytes: HY.c
        }
      }
    }
  },
  42116: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      f: () => qY,
      g: () => vY
    });
    var lY = bY(2174);
    const HY = 32768;

    function vY(YY) {
      return (new TextEncoder).encode(YY).byteLength
    }
    const qY = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(YY, QY, bY, HY, vY) {
        if (this.inFlightBytes + bY > 49152) return await fetch(YY, QY);
        this.inFlightBytes += bY, this.countLabel(HY, 1), null === vY || void 0 === vY || vY(!0);
        const qY = () => {
          this.inFlightBytes -= bY, this.countLabel(HY, -1)
        };
        let BY;
        try {
          BY = await fetch(YY, {
            ...QY,
            keepalive: !0
          })
        } catch (yY) {
          var VY;
          if (qY(), null !== (VY = QY.signal) && void 0 !== VY && VY.aborted || (0, lY.e)()) throw yY;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", yY), null === vY || void 0 === vY || vY(!1), await fetch(YY, QY)
        }
        return qY(), BY
      }
      isInFlight(YY) {
        var QY;
        return (null !== (QY = this.inFlightLabels.get(YY)) && void 0 !== QY ? QY : 0) > 0
      }
      sendBeacon(YY, QY) {
        const bY = vY(QY);
        return !(this.inFlightBytes + bY > 57344) && this.beaconSent(navigator.sendBeacon(YY, new Blob([QY], {
          type: "text/plain"
        })), bY)
      }
      sendUploadBeacon(YY, QY, bY) {
        return !(this.inFlightBytes + bY > 40960) && this.beaconSent(navigator.sendBeacon(YY, QY), bY)
      }
      countLabel(YY, QY) {
        var bY;
        void 0 !== YY && this.inFlightLabels.set(YY, (null !== (bY = this.inFlightLabels.get(YY)) && void 0 !== bY ? bY : 0) + QY)
      }
      beaconSent(YY, QY) {
        return YY && (this.inFlightBytes += QY, setTimeout((() => {
          this.inFlightBytes -= QY
        }), 1e4)), YY
      }
    }
  },
  42120: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY
    });
    var lY = bY(42116),
      HY = bY(1538);
    const vY = 6e4;
    async function qY(YY, QY) {
      const bY = JSON.stringify(QY);
      try {
        const QY = await lY.f.fetch(YY, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: bY,
          signal: (0, HY.q)(vY)
        }, (0, lY.g)(bY));
        return await async function(YY) {
          if (!YY.ok) return 413 === YY.status ? "refused" : "retryLater";
          const QY = await YY.json();
          return "rejected" in QY ? (console.warn(`Session replay manifest refused: ${QY.reason}`), QY.retryable ? "retryLater" : "refused") : "uploaded"
        }(QY)
      } catch (qY) {
        return console.warn("Session replay manifest upload failed.", qY), "retryLater"
      }
    }
  },
  42125: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      g: () => VY
    });
    var lY = bY(42116);
    const HY = 16384,
      vY = 100,
      qY = (0, lY.g)(',"domSegments":[]');

    function BY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HY;
      const {
        domSegments: BY,
        ...VY
      } = YY.manifest, yY = () => ({
        ...YY,
        manifest: {
          ...VY,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), pY = (0, lY.g)(JSON.stringify(yY())), ZY = [];
      let fY = {
          request: yY(),
          items: []
        },
        CY = pY;
      const oY = (YY, QY) => {
          var bY;
          return "domSegments" === QY ? null !== (bY = YY.manifest.domSegments) && void 0 !== bY ? bY : [] : "creatorGrants" === QY ? YY.creatorGrants : YY.manifest[QY]
        },
        FY = (YY, QY, bY) => bY + (YY.length > 0 ? 1 : "domSegments" === QY.list ? qY : 0);
      for (const HY of QY) {
        const YY = (0, lY.g)(JSON.stringify(HY.value));
        let QY = oY(fY.request, HY.list);
        fY.items.length > 0 && (CY + FY(QY, HY, YY) > bY || QY.length >= vY) && (ZY.push(fY), fY = {
          request: yY(),
          items: []
        }, CY = pY, QY = oY(fY.request, HY.list)), CY += FY(QY, HY, YY), "domSegments" === HY.list && (fY.request.manifest.domSegments = QY), QY.push(HY.value), fY.items.push(HY)
      }
      return ZY.push(fY), ZY
    }

    function VY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HY;
      return BY(YY, function(YY) {
        var QY;
        return [...YY.creatorGrants.map((YY => ({
          list: "creatorGrants",
          value: YY
        }))), ...YY.manifest.games.map((YY => ({
          list: "games",
          value: YY
        }))), ...YY.manifest.videoSegments.map((YY => ({
          list: "videoSegments",
          value: YY
        }))), ...YY.manifest.telemetrySegments.map((YY => ({
          list: "telemetrySegments",
          value: YY
        }))), ...(null !== (QY = YY.manifest.domSegments) && void 0 !== QY ? QY : []).map((YY => ({
          list: "domSegments",
          value: YY
        })))]
      }(YY), QY).map((YY => {
        let {
          request: QY
        } = YY;
        return QY
      }))
    }
  },
  42137: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY
    });
    class lY extends Error {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(YY), this.status = QY, this.storageCode = bY
      }
    }
  },
  42107: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      g: () => vY,
      i: () => qY,
      l: () => BY,
      m: () => lY
    });
    const lY = "/index/replay/timeline",
      HY = 102400,
      vY = 100,
      qY = 64,
      BY = 32768
  },
  42102: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      c: () => VY,
      g: () => HY,
      h: () => vY,
      i: () => lY,
      l: () => qY
    });
    const lY = "/index/replay/segment-upload-url",
      HY = "/index/replay/manifest";
    const vY = 65536;

    function qY(YY) {
      return {
        count: Math.ceil(YY.segmentDurationMs / YY.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * YY.bitrate / 8 * (YY.partDurationMs / 1e3)) + 32768
      }
    }
    const BY = 24576,
      VY = (Math.ceil(BY / 3), 432e5)
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);