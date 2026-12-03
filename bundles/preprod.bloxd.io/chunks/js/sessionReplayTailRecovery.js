export const id = 71;
export const ids = [71];
export const modules = {
  43185: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      recoverReplayTails: () => FI
    });
    var WI = sI(43116),
      QI = sI(43),
      TI = sI(43099),
      eI = sI(43072),
      gI = sI(43110),
      MI = sI(1485);
    const OI = 35e3;
    async function lI(II, RI, sI) {
      const WI = {
          token: II.token,
          sequence: RI
        },
        QI = (0, MI.C)(OI),
        TI = void 0 === sI ? QI : (0, MI.s)([sI, QI]);
      let eI = !1;
      try {
        const RI = await fetch(II.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(WI),
          signal: TI
        });
        if (503 === RI.status) {
          const {
            reason: II
          } = await RI.json();
          eI = "release_retrying" === II || "shutting_down" === II
        }
        if (!RI.ok) throw new Error(`HTTP ${RI.status}`);
        const sI = await RI.json();
        return "stored" === sI.outcome ? sI.stored : null
      } catch (gI) {
        if (TI.aborted || eI) throw gI;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${RI}; uploading it from the journal.`, gI), null
      }
    }
    var AI = sI(43129),
      cI = sI(43155),
      zI = sI(6226),
      JI = sI(43133);
    async function qI(II, RI, sI) {
      if (!II.mayStartUpload()) return "retryLater";
      const {
        kind: WI,
        sequence: QI,
        contentType: TI
      } = sI;
      let eI;
      try {
        eI = await sI.bytes()
      } catch (gI) {
        return console.warn(`Session replay couldn't mux late ${WI} segment ${QI}; skipping it.`, gI), "refused"
      }
      try {
        const sI = II.transportFor(RI),
          gI = await sI.requestPutUrl({
            uploadToken: RI.uploadToken,
            kind: WI,
            sequence: QI,
            contentType: TI,
            byteLength: eI.byteLength,
            late: !0
          });
        return "rejected" in gI ? (console.warn(`Session replay late ${WI} segment ${QI} refused: ${gI.reason}`), gI.retryable ? "retryLater" : "refused") : (await sI.put(gI.uploadUrl, eI, TI, gI.ifNoneMatch), "uploaded")
      } catch (gI) {
        return console.warn(`Session replay late ${WI} segment ${QI} upload failed; trying again later.`, gI), "retryLater"
      }
    }
    async function XI(II, RI, sI) {
      var WI;
      const QI = II.nowMs(),
        TI = (null !== (WI = sI.domSegments) && void 0 !== WI ? WI : []).filter((II => II.endMs <= QI));
      for (const eI of [...sI.videoSegments, ...sI.telemetrySegments, ...TI]) sI.endedAtMs = Math.max(sI.endedAtMs, eI.endMs);
      for (const eI of (0, JI.d)({
          uploadToken: RI.uploadToken,
          manifest: sI,
          creatorGrants: [],
          late: !0
        })) {
        const sI = await II.postManifest(RI, eI);
        if ("uploaded" !== sI) return sI
      }
      return "uploaded"
    }
    var wI = sI(43194),
      EI = sI(43206),
      kI = sI(43253),
      bI = sI(43274),
      xI = sI(43261);
    class SI {
      constructor(II, RI, sI, WI, QI) {
        this.frameDurationS = sI, this.onFragment = QI, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = RI, this.lastTimestampUs = RI;
        const TI = II => {
          this.boxes.push(II)
        };
        this.output = new wI.c({
          format: new EI.k({
            fastStart: "fragmented",
            minimumFragmentDuration: WI,
            onFtyp: TI,
            onMoov: TI,
            onMoof: TI,
            onMdat: II => {
              TI(II), this.fragmentDone()
            }
          }),
          target: new kI.f
        }), this.source = new bI.g(II), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(II, RI) {
        const sI = new Uint8Array(II.byteLength);
        II.copyTo(sI), this.addData(sI, II.type, II.timestamp, RI)
      }
      addData(II, RI, sI, WI) {
        const QI = new xI.d(II, RI, (sI - this.firstTimestampUs) / 1e6, this.frameDurationS),
          TI = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, sI), this.pending = this.pending.then((() => (this.addingTimestampUs = sI, this.source.add(QI, TI ? {
          decoderConfig: WI
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var II;
        const RI = HI(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: RI,
          endUs: null !== (II = this.addingTimestampUs) && void 0 !== II ? II : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function HI(II) {
      const RI = new Uint8Array(II.reduce(((II, RI) => II + RI.byteLength), 0));
      let sI = 0;
      for (const WI of II) RI.set(WI, sI), sI += WI.byteLength;
      return RI
    }
    sI(43102);

    function pI(II, RI, sI, WI) {
      const QI = II / 1e3 + sI;
      return {
        startMs: QI,
        endMs: QI + RI / 1e3 + 1e3 / WI
      }
    }
    const vI = 2,
      KI = 18e5;

    function rI(II, RI) {
      const sI = RI[RI.length - 1].timestampUs - II.firstTimestampUs,
        {
          startMs: WI,
          endMs: QI
        } = pI(II.firstTimestampUs, sI, II.epochOffsetMs, II.fps);
      return {
        startMs: Math.round(WI),
        endMs: Math.round(QI),
        width: II.width,
        height: II.height,
        codec: II.codec
      }
    }
    async function dI(II, RI) {
      const sI = [],
        WI = new SI(II.containerCodec, II.firstTimestampUs, 1 / II.fps, vI, (II => {
          let {
            bytes: RI
          } = II;
          sI.push(RI)
        }));
      for (const QI of RI) WI.addData(QI.data, QI.key ? "key" : "delta", QI.timestampUs, II.decoderConfig);
      return await WI.finish(), HI(sI).buffer
    }

    function jI(II, RI, sI) {
      var WI;
      const QI = null === (WI = II.videoProgress) || void 0 === WI ? void 0 : WI.find((II => II.segmentId === RI));
      return void 0 !== QI && (null === sI || QI.partsLanded > sI.partsLanded) ? QI : sI
    }
    const nI = 6e5;
    async function ZI(II, RI) {
      const sI = {
        recordingId: RI.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0
      };
      if (II.nowMs() > II.lateUploadUntilMs(RI) - nI) return {
        ...sI,
        outcome: "expired"
      };
      const WI = new Set;
      let QI;
      try {
        QI = await async function(II, RI, sI, WI) {
          const {
            partJoiner: QI
          } = RI;
          if (void 0 === QI) return sI;
          const TI = II.nowMs() > RI.manifest.endedAtMs + KI,
            eI = new Map;
          for (const {
              header: MI,
              sequence: OI,
              progress: lI
            }
            of sI.video)
            if (null !== OI && null === jI(RI, MI.segmentId, lI)) {
              let RI;
              try {
                RI = await II.releaseJoined(QI, OI)
              } catch (gI) {
                if (!TI) {
                  WI.add(MI.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${OI} in time; uploading it from the journal.`, gI), RI = null
              }
              null !== RI && eI.set(MI.segmentId, RI)
            } return {
            ...sI,
            joined: eI
          }
        }(II, RI, await II.store.read(RI), WI)
      } catch (wI) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${RI.recordingId}; trying again later.`, wI), {
          ...sI,
          outcome: "retryLater"
        }
      }
      const TI = [],
        eI = {
          ...RI.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...QI.dom.length + QI.domTails.length > 0 ? {
            domSegments: TI
          } : {}
        },
        gI = () => eI.videoSegments.length + eI.telemetrySegments.length + TI.length > 0,
        MI = function(II, RI) {
          let sI = II.video.reduce(((II, RI) => {
            let {
              sequence: sI
            } = RI;
            return null === sI ? II : Math.max(II, sI + 1)
          }), RI.nextVideoSequence);
          return {
            segments: [...II.video].sort(((II, RI) => II.header.segmentId - RI.header.segmentId)).map((WI => {
              var QI, TI, eI;
              let {
                header: gI,
                sequence: MI,
                progress: OI,
                chunks: lI
              } = WI;
              const AI = jI(RI, gI.segmentId, OI),
                cI = null === (QI = II.joined) || void 0 === QI ? void 0 : QI.get(gI.segmentId),
                zI = null !== MI && void 0 !== cI ? {
                  sequence: MI,
                  ...cI.meta
                } : null !== MI && null !== AI ? {
                  sequence: MI,
                  ...AI.meta,
                  startMs: Math.round(AI.meta.startMs),
                  endMs: Math.round(AI.meta.endMs),
                  parts: AI.partsLanded
                } : null,
                JI = null !== (TI = null !== (eI = null === cI || void 0 === cI ? void 0 : cI.completeUntilUs) && void 0 !== eI ? eI : null === AI || void 0 === AI ? void 0 : AI.completeUntilUs) && void 0 !== TI ? TI : null,
                qI = function(II) {
                  const RI = [...II].sort(((II, RI) => II.index - RI.index)),
                    sI = [];
                  for (const WI of RI) {
                    if (0 === sI.length ? !WI.key : WI.index !== sI[0].index + sI.length) break;
                    sI.push(WI)
                  }
                  return sI
                }(null === JI ? lI : lI.filter((II => II.timestampUs >= JI))),
                XI = 0 === qI.length ? null : {
                  sequence: sI++,
                  header: {
                    ...gI,
                    firstTimestampUs: qI[0].timestampUs
                  },
                  chunks: qI
                };
              return {
                segmentId: gI.segmentId,
                landed: zI,
                tail: XI
              }
            })),
            nextSequence: sI
          }
        }(QI, RI),
        OI = function(II, RI) {
          var sI;
          let WI = II.dom.reduce(((II, RI) => {
            let {
              sequence: sI
            } = RI;
            return Math.max(II, sI + 1)
          }), null !== (sI = RI.nextDomSequence) && void 0 !== sI ? sI : 0);
          const QI = [...II.domTails].sort(((II, RI) => II.chunkIndex - RI.chunkIndex || II.fromChar - RI.fromChar)),
            TI = [];
          for (const eI of QI) {
            const II = TI[TI.length - 1],
              RI = (null === II || void 0 === II ? void 0 : II.chunkIndex) === eI.chunkIndex;
            eI.fromChar === (RI ? II.text.length : 0) && (RI ? (II.text += eI.text, II.last = eI) : TI.push({
              chunkIndex: eI.chunkIndex,
              sequence: WI++,
              text: eI.text,
              last: eI
            }))
          }
          return {
            tails: TI,
            nextSequence: WI
          }
        }(QI, RI),
        lI = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: []
        };
      let AI = !1;
      const cI = async QI => {
        if (gI()) {
          const gI = await XI(II, RI, eI);
          if ("retryLater" === QI && "uploaded" === gI) try {
            var TI;
            const sI = OI.tails.find((II => {
                let {
                  chunkIndex: RI
                } = II;
                return !lI.domTailChunks.includes(RI)
              })),
              WI = null !== (TI = null === sI || void 0 === sI ? void 0 : sI.sequence) && void 0 !== TI ? TI : OI.nextSequence;
            await II.store.forgetSent({
              ...RI,
              nextVideoSequence: MI.nextSequence,
              nextDomSequence: WI
            }, lI)
          } catch (wI) {
            console.warn(`Session replay couldn't drop what it sent of ${RI.recordingId} from its journal.`, wI)
          }
          if ("refused" === gI && WI.size > 0) return {
            ...sI,
            outcome: "refused"
          }
        }
        return {
          ...sI,
          outcome: QI
        }
      };
      for (const {
          segmentId: XI,
          landed: EI,
          tail: kI
        }
        of MI.segments)
        if (!WI.has(XI)) {
          if (null !== EI && eI.videoSegments.push(EI), null !== kI) {
            const WI = await qI(II, RI, {
              kind: "video",
              sequence: kI.sequence,
              contentType: "video/mp4",
              bytes: () => II.mux(kI.header, kI.chunks)
            });
            if ("retryLater" === WI) return await cI(WI);
            "refused" === WI ? AI = !0 : (eI.videoSegments.push({
              sequence: kI.sequence,
              ...rI(kI.header, kI.chunks)
            }), sI.videoSegments++)
          }
          lI.videoSegmentIds.push(XI)
        } const zI = [...QI.telemetry].sort(((II, RI) => II.sequence - RI.sequence));
      for (const XI of zI) {
        const WI = XI.landed ? "uploaded" : await qI(II, RI, {
          kind: "telemetry",
          sequence: XI.sequence,
          contentType: "application/octet-stream",
          bytes: async () => XI.bytes
        });
        if ("retryLater" === WI) return await cI(WI);
        lI.telemetrySequences.push(XI.sequence), "refused" !== WI ? (eI.telemetrySegments.push({
          sequence: XI.sequence,
          startMs: Math.round(XI.startMs),
          endMs: Math.round(XI.endMs)
        }), sI.telemetrySegments++) : AI = !0
      }
      const JI = [...QI.dom].sort(((II, RI) => II.sequence - RI.sequence));
      for (const {
          sequence: XI,
          chunk: EI,
          bytes: kI
        }
        of JI) {
        const WI = null === kI ? "uploaded" : await qI(II, RI, {
          kind: "dom",
          sequence: XI,
          contentType: "application/octet-stream",
          bytes: async () => kI
        });
        if ("retryLater" === WI) return await cI(WI);
        lI.domSequences.push(XI), TI.push({
          sequence: XI,
          ...EI
        }), "uploaded" === WI && sI.domSegments++
      }
      for (const {
          chunkIndex: XI,
          sequence: EI,
          text: kI,
          last: bI
        }
        of OI.tails) {
        let WI;
        const QI = await qI(II, RI, {
          kind: "dom",
          sequence: EI,
          contentType: "application/octet-stream",
          bytes: async () => (WI = await II.packDom(kI), WI.bytes.buffer)
        });
        if ("retryLater" === QI) return await cI(QI);
        if (lI.domTailChunks.push(XI), "refused" === QI) {
          AI = !0;
          continue
        }
        const {
          bytes: eI,
          inflatedBytes: gI
        } = WI, {
          startMs: MI,
          endMs: OI,
          summary: zI
        } = bI;
        TI.push({
          sequence: EI,
          startMs: MI,
          endMs: OI,
          byteLength: eI.byteLength,
          summary: {
            ...zI,
            size: gI
          }
        }), sI.domSegments++
      }
      return WI.size > 0 ? await cI("retryLater") : gI() ? {
        ...sI,
        outcome: await XI(II, RI, eI)
      } : AI ? {
        ...sI,
        outcome: "refused"
      } : sI
    }
    var LI = sI(43136),
      CI = sI(43143);
    async function FI() {
      const II = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!cI.c.supported || void 0 === II) return;
      const RI = new cI.c,
        sI = new LI.b,
        MI = new TI.b,
        OI = await async function(II) {
          const RI = [];
          for (const WI of await II.store.listRecordings()) {
            let QI = {
              recordingId: WI.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0
            };
            try {
              await II.withLock(WI.recordingId, (async () => {
                const RI = (await II.store.listRecordings()).find((II => {
                  let {
                    recordingId: RI
                  } = II;
                  return RI === WI.recordingId
                }));
                if (void 0 !== RI) {
                  try {
                    QI = await ZI(II, RI)
                  } catch (sI) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${WI.recordingId}; forgetting it.`, sI), QI = {
                      ...QI,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== QI.outcome && await II.store.deleteRecording(WI.recordingId)
                } else QI = {
                  ...QI,
                  outcome: "nothing"
                }
              }))
            } catch (sI) {
              console.warn(`Session replay couldn't forget ${WI.recordingId}'s journal.`, sI)
            }
            RI.push(QI)
          }
          return RI
        }({
          store: RI,
          transportFor: II => {
            var RI;
            return new CI.e((null !== (RI = II.endpoints) && void 0 !== RI ? RI : (0, gI.d)()).segmentUploadUrl, {
              relay: sI.for(II)
            })
          },
          postManifest: (II, RI) => {
            var sI;
            return (0, AI.c)((null !== (sI = II.endpoints) && void 0 !== sI ? sI : (0, gI.d)()).manifestUrl, RI)
          },
          withLock: async (RI, sI) => {
            await II.request((0, zI.q)(RI), {
              ifAvailable: !0
            }, (async II => {
              null !== II && await sI()
            }))
          },
          mux: dI,
          packDom: II => MI.pack(II).catch((() => (0, eI.c)(II))),
          releaseJoined: lI,
          nowMs: Date.now,
          lateUploadUntilMs: II => {
            var RI;
            return null !== (RI = II.lateUploadUntilMs) && void 0 !== RI ? RI : II.expiresAtMs + WI.d
          },
          mayStartUpload: () => !0
        }).finally((() => {
          MI.close()
        }));
      for (const WI of OI) "live" !== WI.outcome && console.info(`Session replay: ${WI.outcome} what an earlier page load left of ${WI.recordingId} (${WI.videoSegments} video, ${WI.telemetrySegments} telemetry, ${WI.domSegments} page recording).`);
      0 === (await RI.listRecordings()).length && QI.j.removeItem(zI.k)
    }
  },
  43256: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);