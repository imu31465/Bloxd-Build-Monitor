export const id = 72;
export const ids = [72];
export const modules = {
  42197: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      recoverReplayTails: () => OY
    });
    var lY = bY(42102),
      HY = bY(29),
      vY = bY(42080),
      qY = bY(42059),
      BY = bY(42094),
      VY = bY(1538);
    const yY = 35e3;
    async function pY(YY, QY, bY) {
      const lY = {
          token: YY.token,
          sequence: QY
        },
        HY = (0, VY.q)(yY),
        vY = void 0 === bY ? HY : (0, VY.i)([bY, HY]);
      let qY = !1;
      try {
        const QY = await fetch(YY.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(lY),
          signal: vY
        });
        if (503 === QY.status) {
          const {
            reason: YY
          } = await QY.json();
          qY = "release_retrying" === YY || "shutting_down" === YY
        }
        if (!QY.ok) throw new Error(`HTTP ${QY.status}`);
        const bY = await QY.json();
        return "stored" === bY.outcome ? bY.stored : null
      } catch (BY) {
        if (vY.aborted || qY) throw BY;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${QY}; uploading it from the journal.`, BY), null
      }
    }
    var ZY = bY(42120),
      fY = bY(42165),
      CY = bY(6987),
      oY = bY(42191);
    var FY = bY(42125);
    async function xY(YY, QY, bY) {
      if (!YY.mayStartUpload()) return "retryLater";
      const {
        kind: lY,
        sequence: HY,
        contentType: vY
      } = bY;
      let qY;
      try {
        qY = await bY.bytes()
      } catch (BY) {
        return console.warn(`Session replay couldn't mux late ${lY} segment ${HY}; skipping it.`, BY), "refused"
      }
      try {
        const bY = YY.transportFor(QY),
          BY = await bY.requestPutUrl({
            uploadToken: QY.uploadToken,
            kind: lY,
            sequence: HY,
            contentType: vY,
            byteLength: qY.byteLength,
            late: !0
          });
        return "rejected" in BY ? (console.warn(`Session replay late ${lY} segment ${HY} refused: ${BY.reason}`), BY.retryable ? "retryLater" : "refused") : (await bY.put(BY.uploadUrl, qY, vY, BY.ifNoneMatch), "uploaded")
      } catch (BY) {
        return console.warn(`Session replay late ${lY} segment ${HY} upload failed; trying again later.`, BY), "retryLater"
      }
    }
    async function KY(YY, QY, bY) {
      var lY;
      const HY = YY.nowMs(),
        vY = (null !== (lY = bY.domSegments) && void 0 !== lY ? lY : []).filter((YY => YY.endMs <= HY));
      for (const qY of [...bY.videoSegments, ...bY.telemetrySegments, ...vY]) bY.endedAtMs = Math.max(bY.endedAtMs, qY.endMs);
      for (const qY of (0, FY.g)({
          uploadToken: QY.uploadToken,
          manifest: bY,
          creatorGrants: [],
          late: !0
        })) {
        const bY = await YY.postManifest(QY, qY);
        if ("uploaded" !== bY) return bY
      }
      return "uploaded"
    }
    var eY = bY(42206),
      DY = bY(42220),
      GY = bY(42284),
      AY = bY(42305),
      LY = bY(42294);
    class mY {
      constructor(YY, QY, bY, lY, HY) {
        this.frameDurationS = bY, this.onFragment = HY, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = QY, this.lastTimestampUs = QY;
        const vY = YY => {
          this.boxes.push(YY)
        };
        this.output = new eY.b({
          format: new DY.f({
            fastStart: "fragmented",
            minimumFragmentDuration: lY,
            onFtyp: vY,
            onMoov: vY,
            onMoof: vY,
            onMdat: YY => {
              vY(YY), this.fragmentDone()
            }
          }),
          target: new GY.d
        }), this.source = new AY.i(YY), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(YY, QY) {
        const bY = new Uint8Array(YY.byteLength);
        YY.copyTo(bY), this.addData(bY, YY.type, YY.timestamp, QY)
      }
      addData(YY, QY, bY, lY) {
        const HY = new LY.e(YY, QY, (bY - this.firstTimestampUs) / 1e6, this.frameDurationS),
          vY = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, bY), this.pending = this.pending.then((() => (this.addingTimestampUs = bY, this.source.add(HY, vY ? {
          decoderConfig: lY
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var YY;
        const QY = PY(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: QY,
          endUs: null !== (YY = this.addingTimestampUs) && void 0 !== YY ? YY : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function PY(YY) {
      const QY = new Uint8Array(YY.reduce(((YY, QY) => YY + QY.byteLength), 0));
      let bY = 0;
      for (const lY of YY) QY.set(lY, bY), bY += lY.byteLength;
      return QY
    }
    bY(42085);

    function rY(YY, QY, bY, lY) {
      const HY = YY / 1e3 + bY;
      return {
        startMs: HY,
        endMs: HY + QY / 1e3 + 1e3 / lY
      }
    }
    const jY = 2,
      cY = 18e5;

    function hY(YY, QY) {
      const bY = QY[QY.length - 1].timestampUs - YY.firstTimestampUs,
        {
          startMs: lY,
          endMs: HY
        } = rY(YY.firstTimestampUs, bY, YY.epochOffsetMs, YY.fps);
      return {
        startMs: Math.round(lY),
        endMs: Math.round(HY),
        width: YY.width,
        height: YY.height,
        codec: YY.codec
      }
    }
    async function wY(YY, QY) {
      const bY = [],
        lY = new mY(YY.containerCodec, YY.firstTimestampUs, 1 / YY.fps, jY, (YY => {
          let {
            bytes: QY
          } = YY;
          bY.push(QY)
        }));
      for (const HY of QY) lY.addData(HY.data, HY.key ? "key" : "delta", HY.timestampUs, YY.decoderConfig);
      return await lY.finish(), PY(bY).buffer
    }

    function dY(YY, QY, bY) {
      var lY;
      const HY = null === (lY = YY.videoProgress) || void 0 === lY ? void 0 : lY.find((YY => YY.segmentId === QY));
      return void 0 !== HY && (null === bY || HY.partsLanded > bY.partsLanded) ? HY : bY
    }
    const gY = 6e5;
    async function zY(YY, QY) {
      const bY = {
        recordingId: QY.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (YY.nowMs() > YY.lateUploadUntilMs(QY) - gY) return {
        ...bY,
        outcome: "expired"
      };
      const lY = new Set;
      let HY;
      try {
        HY = await async function(YY, QY, bY, lY) {
          const {
            partJoiner: HY
          } = QY;
          if (void 0 === HY) return bY;
          const vY = YY.nowMs() > QY.manifest.endedAtMs + cY,
            qY = new Map;
          for (const {
              header: VY,
              sequence: yY,
              progress: pY
            }
            of bY.video)
            if (null !== yY && null === dY(QY, VY.segmentId, pY)) {
              let QY;
              try {
                QY = await YY.releaseJoined(HY, yY)
              } catch (BY) {
                if (!vY) {
                  lY.add(VY.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${yY} in time; uploading it from the journal.`, BY), QY = null
              }
              null !== QY && qY.set(VY.segmentId, QY)
            } return {
            ...bY,
            joined: qY
          }
        }(YY, QY, await YY.store.read(QY), lY)
      } catch (AY) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${QY.recordingId}; trying again later.`, AY), {
          ...bY,
          outcome: "retryLater"
        }
      }
      const vY = [],
        qY = {
          ...QY.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...HY.dom.length + HY.domTails.length > 0 ? {
            domSegments: vY
          } : {}
        },
        BY = () => qY.videoSegments.length + qY.telemetrySegments.length + vY.length > 0,
        VY = function(YY, QY) {
          let bY = YY.video.reduce(((YY, QY) => {
            let {
              sequence: bY
            } = QY;
            return null === bY ? YY : Math.max(YY, bY + 1)
          }), QY.nextVideoSequence);
          return {
            segments: [...YY.video].sort(((YY, QY) => YY.header.segmentId - QY.header.segmentId)).map((lY => {
              var HY, vY, qY;
              let {
                header: BY,
                sequence: VY,
                progress: yY,
                chunks: pY
              } = lY;
              const ZY = dY(QY, BY.segmentId, yY),
                fY = null === (HY = YY.joined) || void 0 === HY ? void 0 : HY.get(BY.segmentId),
                CY = null !== VY && void 0 !== fY ? {
                  sequence: VY,
                  ...fY.meta
                } : null !== VY && null !== ZY ? {
                  sequence: VY,
                  ...ZY.meta,
                  startMs: Math.round(ZY.meta.startMs),
                  endMs: Math.round(ZY.meta.endMs),
                  parts: ZY.partsLanded
                } : null,
                oY = null !== (vY = null !== (qY = null === fY || void 0 === fY ? void 0 : fY.completeUntilUs) && void 0 !== qY ? qY : null === ZY || void 0 === ZY ? void 0 : ZY.completeUntilUs) && void 0 !== vY ? vY : null,
                FY = function(YY) {
                  const QY = [...YY].sort(((YY, QY) => YY.index - QY.index)),
                    bY = [];
                  for (const lY of QY) {
                    if (0 === bY.length ? !lY.key : lY.index !== bY[0].index + bY.length) break;
                    bY.push(lY)
                  }
                  return bY
                }(null === oY ? pY : pY.filter((YY => YY.timestampUs >= oY))),
                xY = 0 === FY.length ? null : {
                  sequence: bY++,
                  header: {
                    ...BY,
                    firstTimestampUs: FY[0].timestampUs
                  },
                  chunks: FY
                };
              return {
                segmentId: BY.segmentId,
                landed: CY,
                tail: xY
              }
            })),
            nextSequence: bY
          }
        }(HY, QY),
        yY = function(YY, QY) {
          var bY;
          let lY = YY.dom.reduce(((YY, QY) => {
            let {
              sequence: bY
            } = QY;
            return Math.max(YY, bY + 1)
          }), null !== (bY = QY.nextDomSequence) && void 0 !== bY ? bY : 0);
          const HY = [...YY.domTails].sort(((YY, QY) => YY.chunkIndex - QY.chunkIndex || YY.fromChar - QY.fromChar)),
            vY = [];
          for (const qY of HY) {
            const YY = vY[vY.length - 1],
              QY = (null === YY || void 0 === YY ? void 0 : YY.chunkIndex) === qY.chunkIndex;
            qY.fromChar === (QY ? YY.text.length : 0) && (QY ? (YY.text += qY.text, YY.last = qY) : vY.push({
              chunkIndex: qY.chunkIndex,
              sequence: lY++,
              text: qY.text,
              last: qY
            }))
          }
          return {
            tails: vY,
            nextSequence: lY
          }
        }(HY, QY),
        pY = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let ZY = !1;
      const fY = async () => {
        if (0 !== pY.timelineUuids.length) try {
          await YY.store.forgetSent(QY, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: pY.timelineUuids
          })
        } catch (AY) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${QY.recordingId} from its journal.`, AY)
        }
      }, CY = async HY => {
        let vY = !1;
        if (BY()) {
          const BY = await KY(YY, QY, qY);
          if ("retryLater" === HY && "uploaded" === BY) {
            vY = !0;
            try {
              var ZY;
              const bY = yY.tails.find((YY => {
                  let {
                    chunkIndex: QY
                  } = YY;
                  return !pY.domTailChunks.includes(QY)
                })),
                lY = null !== (ZY = null === bY || void 0 === bY ? void 0 : bY.sequence) && void 0 !== ZY ? ZY : yY.nextSequence;
              await YY.store.forgetSent({
                ...QY,
                nextVideoSequence: VY.nextSequence,
                nextDomSequence: lY
              }, pY)
            } catch (AY) {
              console.warn(`Session replay couldn't drop what it sent of ${QY.recordingId} from its journal.`, AY)
            }
          }
          if ("refused" === BY && lY.size > 0) return {
            ...bY,
            outcome: "refused"
          }
        }
        return "retryLater" !== HY || vY || await fY(), {
          ...bY,
          outcome: HY
        }
      };
      for (const {
          segmentId: oY,
          landed: KY,
          tail: LY
        }
        of VY.segments)
        if (!lY.has(oY)) {
          if (null !== KY && qY.videoSegments.push(KY), null !== LY) {
            const lY = await xY(YY, QY, {
              kind: "video",
              sequence: LY.sequence,
              contentType: "video/mp4",
              bytes: () => YY.mux(LY.header, LY.chunks)
            });
            if ("retryLater" === lY) return await CY(lY);
            "refused" === lY ? ZY = !0 : (qY.videoSegments.push({
              sequence: LY.sequence,
              ...hY(LY.header, LY.chunks)
            }), bY.videoSegments++)
          }
          pY.videoSegmentIds.push(oY)
        } const FY = [...HY.telemetry].sort(((YY, QY) => YY.sequence - QY.sequence));
      for (const oY of FY) {
        const lY = oY.landed ? "uploaded" : await xY(YY, QY, {
          kind: "telemetry",
          sequence: oY.sequence,
          contentType: "application/octet-stream",
          bytes: async () => oY.bytes
        });
        if ("retryLater" === lY) return await CY(lY);
        pY.telemetrySequences.push(oY.sequence), "refused" !== lY ? (qY.telemetrySegments.push({
          sequence: oY.sequence,
          startMs: Math.round(oY.startMs),
          endMs: Math.round(oY.endMs)
        }), bY.telemetrySegments++) : ZY = !0
      }
      const eY = [...HY.dom].sort(((YY, QY) => YY.sequence - QY.sequence));
      for (const {
          sequence: oY,
          chunk: KY,
          bytes: LY
        }
        of eY) {
        const lY = null === LY ? "uploaded" : await xY(YY, QY, {
          kind: "dom",
          sequence: oY,
          contentType: "application/octet-stream",
          bytes: async () => LY
        });
        if ("retryLater" === lY) return await CY(lY);
        pY.domSequences.push(oY), vY.push({
          sequence: oY,
          ...KY
        }), "uploaded" === lY && bY.domSegments++
      }
      for (const {
          chunkIndex: oY,
          sequence: KY,
          text: LY,
          last: mY
        }
        of yY.tails) {
        let lY;
        const HY = await xY(YY, QY, {
          kind: "dom",
          sequence: KY,
          contentType: "application/octet-stream",
          bytes: async () => (lY = await YY.packDom(LY), lY.bytes.buffer)
        });
        if ("retryLater" === HY) return await CY(HY);
        if (pY.domTailChunks.push(oY), "refused" === HY) {
          ZY = !0;
          continue
        }
        const {
          bytes: qY,
          inflatedBytes: BY
        } = lY, {
          startMs: VY,
          endMs: yY,
          summary: fY
        } = mY;
        vY.push({
          sequence: KY,
          startMs: VY,
          endMs: yY,
          byteLength: qY.byteLength,
          summary: {
            ...fY,
            size: BY
          }
        }), bY.domSegments++
      }
      const DY = await async function(YY, QY, bY, lY) {
        var HY;
        const vY = null === (HY = QY.endpoints) || void 0 === HY ? void 0 : HY.timeline;
        let qY = 0;
        if (void 0 === vY || 0 === bY.timeline.length) return {
          outcome: "done",
          sentEvents: qY
        };
        const BY = [...bY.timeline].sort(((YY, QY) => YY.event.timestampMs - QY.event.timestampMs)).map((YY => {
            let {
              event: QY
            } = YY;
            return QY
          })),
          VY = (0, oY.d)(QY.uploadToken, BY, vY, YY.nowMs());
        for (const [yY, pY] of VY.entries()) {
          if (!YY.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: qY
          };
          const QY = await YY.postTimeline(vY.url, {
            ...pY,
            sentAtMs: YY.nowMs()
          });
          if ("retryLater" === QY) return {
            outcome: QY,
            sentEvents: qY
          };
          if ("refused" === QY) {
            for (const {
                uuid: YY
              }
              of VY.slice(yY).flatMap((YY => YY.events))) lY.timelineUuids.push(YY);
            return {
              outcome: "done",
              sentEvents: qY
            }
          }
          for (const {
              uuid: YY
            }
            of pY.events) lY.timelineUuids.push(YY);
          "uploaded" === QY && (qY += pY.events.length)
        }
        return {
          outcome: "done",
          sentEvents: qY
        }
      }(YY, QY, HY, pY);
      if (bY.timelineEvents = DY.sentEvents, lY.size > 0 || "retryLater" === DY.outcome) return await CY("retryLater");
      if (!BY()) return ZY ? {
        ...bY,
        outcome: "refused"
      } : DY.sentEvents > 0 ? {
        ...bY,
        outcome: "uploaded"
      } : bY;
      const GY = await KY(YY, QY, qY);
      return "retryLater" === GY && await fY(), {
        ...bY,
        outcome: GY
      }
    }
    var iY = bY(42130),
      uY = bY(42146);
    async function OY() {
      const YY = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!fY.d.supported || void 0 === YY) return;
      const QY = new fY.d,
        bY = new iY.c,
        VY = new vY.e,
        yY = await async function(YY) {
          const QY = [];
          for (const lY of await YY.store.listRecordings()) {
            let HY = {
              recordingId: lY.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await YY.withLock(lY.recordingId, (async () => {
                const QY = (await YY.store.listRecordings()).find((YY => {
                  let {
                    recordingId: QY
                  } = YY;
                  return QY === lY.recordingId
                }));
                if (void 0 !== QY) {
                  try {
                    HY = await zY(YY, QY)
                  } catch (bY) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${lY.recordingId}; forgetting it.`, bY), HY = {
                      ...HY,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== HY.outcome && await YY.store.deleteRecording(lY.recordingId)
                } else HY = {
                  ...HY,
                  outcome: "nothing"
                }
              }))
            } catch (bY) {
              console.warn(`Session replay couldn't forget ${lY.recordingId}'s journal.`, bY)
            }
            QY.push(HY)
          }
          return QY
        }({
          store: QY,
          transportFor: YY => {
            var QY;
            return new uY.i((null !== (QY = YY.endpoints) && void 0 !== QY ? QY : (0, BY.b)()).segmentUploadUrl, {
              relay: bY.for(YY)
            })
          },
          postManifest: (YY, QY) => {
            var bY;
            return (0, ZY.e)((null !== (bY = YY.endpoints) && void 0 !== bY ? bY : (0, BY.b)()).manifestUrl, QY)
          },
          withLock: async (QY, bY) => {
            await YY.request((0, CY.p)(QY), {
              ifAvailable: !0
            }, (async YY => {
              null !== YY && await bY()
            }))
          },
          postTimeline: oY.b,
          mux: wY,
          packDom: YY => VY.pack(YY).catch((() => (0, qY.e)(YY))),
          releaseJoined: pY,
          nowMs: Date.now,
          lateUploadUntilMs: YY => {
            var QY;
            return null !== (QY = YY.lateUploadUntilMs) && void 0 !== QY ? QY : YY.expiresAtMs + lY.c
          },
          mayStartUpload: () => !0
        }).finally((() => {
          VY.close()
        }));
      for (const lY of yY) "live" !== lY.outcome && console.info(`Session replay: ${lY.outcome} what an earlier page load left of ${lY.recordingId} (${lY.videoSegments} video, ${lY.telemetrySegments} telemetry, ${lY.domSegments} page recording, ${lY.timelineEvents} timeline events).`);
      0 === (await QY.listRecordings()).length && HY.k.removeItem(CY.j)
    }
  },
  42191: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY,
      c: () => BY,
      d: () => qY
    });
    var lY = bY(42116),
      HY = bY(1538);
    const vY = 3e4;

    function qY(YY, QY, bY, HY) {
      const vY = (0, lY.g)(JSON.stringify({
          uploadToken: YY,
          sentAtMs: HY,
          events: []
        })),
        qY = [];
      let BY = [],
        VY = vY;
      for (const yY of QY) {
        const QY = (0, lY.g)(JSON.stringify(yY)) + 1;
        BY.length > 0 && (BY.length >= bY.maxEvents || VY + QY > bY.maxBodyBytes) && (qY.push({
          uploadToken: YY,
          sentAtMs: HY,
          events: BY
        }), BY = [], VY = vY), BY.push(yY), VY += QY
      }
      return BY.length > 0 && qY.push({
        uploadToken: YY,
        sentAtMs: HY,
        events: BY
      }), qY
    }
    async function BY(YY) {
      if (!YY.ok) return {
        outcome: 408 === YY.status || 429 === YY.status || YY.status >= 500 ? "retryLater" : "dropped"
      };
      const QY = await YY.json();
      return "rejected" in QY ? {
        outcome: QY.retryable ? "retryLater" : "refused",
        reason: QY.reason
      } : {
        outcome: "sent"
      }
    }
    async function VY(YY, QY, bY) {
      const lY = (0, HY.q)(vY);
      try {
        const vY = await fetch(YY, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(QY),
            signal: void 0 === bY ? lY : (0, HY.i)([lY, bY])
          }),
          {
            outcome: qY,
            reason: VY
          } = await BY(vY);
        return "refused" === qY || "dropped" === qY ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==VY&&void 0!==VY?VY:vY.status}`), qY) : "sent" === qY ? "uploaded" : "retryLater"
      } catch (qY) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", qY), "retryLater"
      }
    }
  },
  42287: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);