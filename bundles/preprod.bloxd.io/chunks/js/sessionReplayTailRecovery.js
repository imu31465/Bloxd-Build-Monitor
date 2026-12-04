export const id = 71;
export const ids = [71];
export const modules = {
  43006: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      recoverReplayTails: () => dF
    });
    var KF = IF(42919),
      sF = IF(49),
      AF = IF(42903),
      uF = IF(42880),
      iF = IF(42915),
      bF = IF(1413);
    const oF = 35e3;
    async function rF(FF, cF, IF) {
      const KF = {
          token: FF.token,
          sequence: cF
        },
        sF = (0, bF.A)(oF),
        AF = void 0 === IF ? sF : (0, bF.r)([IF, sF]);
      let uF = !1;
      try {
        const cF = await fetch(FF.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(KF),
          signal: AF
        });
        if (503 === cF.status) {
          const {
            reason: FF
          } = await cF.json();
          uF = "release_retrying" === FF || "shutting_down" === FF
        }
        if (!cF.ok) throw new Error(`HTTP ${cF.status}`);
        const IF = await cF.json();
        return "stored" === IF.outcome ? IF.stored : null
      } catch (iF) {
        if (AF.aborted || uF) throw iF;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${cF}; uploading it from the journal.`, iF), null
      }
    }
    var GF = IF(42932),
      kF = IF(42973),
      QF = IF(6069),
      YF = IF(42935);
    async function zF(FF, cF, IF) {
      if (!FF.mayStartUpload()) return "retryLater";
      const {
        kind: KF,
        sequence: sF,
        contentType: AF
      } = IF;
      let uF;
      try {
        uF = await IF.bytes()
      } catch (iF) {
        return console.warn(`Session replay couldn't mux late ${KF} segment ${sF}; skipping it.`, iF), "refused"
      }
      try {
        const IF = FF.transportFor(cF),
          iF = await IF.requestPutUrl({
            uploadToken: cF.uploadToken,
            kind: KF,
            sequence: sF,
            contentType: AF,
            byteLength: uF.byteLength,
            late: !0
          });
        return "rejected" in iF ? (console.warn(`Session replay late ${KF} segment ${sF} refused: ${iF.reason}`), iF.retryable ? "retryLater" : "refused") : (await IF.put(iF.uploadUrl, uF, AF, iF.ifNoneMatch), "uploaded")
      } catch (iF) {
        return console.warn(`Session replay late ${KF} segment ${sF} upload failed; trying again later.`, iF), "retryLater"
      }
    }
    async function BF(FF, cF, IF) {
      var KF;
      const sF = FF.nowMs(),
        AF = (null !== (KF = IF.domSegments) && void 0 !== KF ? KF : []).filter((FF => FF.endMs <= sF));
      for (const uF of [...IF.videoSegments, ...IF.telemetrySegments, ...AF]) IF.endedAtMs = Math.max(IF.endedAtMs, uF.endMs);
      for (const uF of (0, YF.f)({
          uploadToken: cF.uploadToken,
          manifest: IF,
          creatorGrants: [],
          late: !0
        })) {
        const IF = await FF.postManifest(cF, uF);
        if ("uploaded" !== IF) return IF
      }
      return "uploaded"
    }
    var JF = IF(43014),
      SF = IF(43028),
      VF = IF(43087),
      tF = IF(43122),
      RF = IF(43102);
    class pF {
      constructor(FF, cF, IF, KF, sF) {
        this.frameDurationS = IF, this.onFragment = sF, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = cF, this.lastTimestampUs = cF;
        const AF = FF => {
          this.boxes.push(FF)
        };
        this.output = new JF.d({
          format: new SF.h({
            fastStart: "fragmented",
            minimumFragmentDuration: KF,
            onFtyp: AF,
            onMoov: AF,
            onMoof: AF,
            onMdat: FF => {
              AF(FF), this.fragmentDone()
            }
          }),
          target: new VF.d
        }), this.source = new tF.h(FF), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(FF, cF) {
        const IF = new Uint8Array(FF.byteLength);
        FF.copyTo(IF), this.addData(IF, FF.type, FF.timestamp, cF)
      }
      addData(FF, cF, IF, KF) {
        const sF = new RF.b(FF, cF, (IF - this.firstTimestampUs) / 1e6, this.frameDurationS),
          AF = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, IF), this.pending = this.pending.then((() => (this.addingTimestampUs = IF, this.source.add(sF, AF ? {
          decoderConfig: KF
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var FF;
        const cF = fF(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: cF,
          endUs: null !== (FF = this.addingTimestampUs) && void 0 !== FF ? FF : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function fF(FF) {
      const cF = new Uint8Array(FF.reduce(((FF, cF) => FF + cF.byteLength), 0));
      let IF = 0;
      for (const KF of FF) cF.set(KF, IF), IF += KF.byteLength;
      return cF
    }
    IF(42909);

    function MF(FF, cF, IF, KF) {
      const sF = FF / 1e3 + IF;
      return {
        startMs: sF,
        endMs: sF + cF / 1e3 + 1e3 / KF
      }
    }
    const eF = 2,
      DF = 18e5;

    function LF(FF, cF) {
      const IF = cF[cF.length - 1].timestampUs - FF.firstTimestampUs,
        {
          startMs: KF,
          endMs: sF
        } = MF(FF.firstTimestampUs, IF, FF.epochOffsetMs, FF.fps);
      return {
        startMs: Math.round(KF),
        endMs: Math.round(sF),
        width: FF.width,
        height: FF.height,
        codec: FF.codec
      }
    }
    async function CF(FF, cF) {
      const IF = [],
        KF = new pF(FF.containerCodec, FF.firstTimestampUs, 1 / FF.fps, eF, (FF => {
          let {
            bytes: cF
          } = FF;
          IF.push(cF)
        }));
      for (const sF of cF) KF.addData(sF.data, sF.key ? "key" : "delta", sF.timestampUs, FF.decoderConfig);
      return await KF.finish(), fF(IF).buffer
    }

    function xF(FF, cF, IF) {
      var KF;
      const sF = null === (KF = FF.videoProgress) || void 0 === KF ? void 0 : KF.find((FF => FF.segmentId === cF));
      return void 0 !== sF && (null === IF || sF.partsLanded > IF.partsLanded) ? sF : IF
    }
    const aF = 6e5;
    async function qF(FF, cF) {
      const IF = {
        recordingId: cF.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0
      };
      if (FF.nowMs() > FF.lateUploadUntilMs(cF) - aF) return {
        ...IF,
        outcome: "expired"
      };
      const KF = new Set;
      let sF;
      try {
        sF = await async function(FF, cF, IF, KF) {
          const {
            partJoiner: sF
          } = cF;
          if (void 0 === sF) return IF;
          const AF = FF.nowMs() > cF.manifest.endedAtMs + DF,
            uF = new Map;
          for (const {
              header: bF,
              sequence: oF,
              progress: rF
            }
            of IF.video)
            if (null !== oF && null === xF(cF, bF.segmentId, rF)) {
              let cF;
              try {
                cF = await FF.releaseJoined(sF, oF)
              } catch (iF) {
                if (!AF) {
                  KF.add(bF.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${oF} in time; uploading it from the journal.`, iF), cF = null
              }
              null !== cF && uF.set(bF.segmentId, cF)
            } return {
            ...IF,
            joined: uF
          }
        }(FF, cF, await FF.store.read(cF), KF)
      } catch (JF) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${cF.recordingId}; trying again later.`, JF), {
          ...IF,
          outcome: "retryLater"
        }
      }
      const AF = [],
        uF = {
          ...cF.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...sF.dom.length + sF.domTails.length > 0 ? {
            domSegments: AF
          } : {}
        },
        iF = () => uF.videoSegments.length + uF.telemetrySegments.length + AF.length > 0,
        bF = function(FF, cF) {
          let IF = FF.video.reduce(((FF, cF) => {
            let {
              sequence: IF
            } = cF;
            return null === IF ? FF : Math.max(FF, IF + 1)
          }), cF.nextVideoSequence);
          return {
            segments: [...FF.video].sort(((FF, cF) => FF.header.segmentId - cF.header.segmentId)).map((KF => {
              var sF, AF, uF;
              let {
                header: iF,
                sequence: bF,
                progress: oF,
                chunks: rF
              } = KF;
              const GF = xF(cF, iF.segmentId, oF),
                kF = null === (sF = FF.joined) || void 0 === sF ? void 0 : sF.get(iF.segmentId),
                QF = null !== bF && void 0 !== kF ? {
                  sequence: bF,
                  ...kF.meta
                } : null !== bF && null !== GF ? {
                  sequence: bF,
                  ...GF.meta,
                  startMs: Math.round(GF.meta.startMs),
                  endMs: Math.round(GF.meta.endMs),
                  parts: GF.partsLanded
                } : null,
                YF = null !== (AF = null !== (uF = null === kF || void 0 === kF ? void 0 : kF.completeUntilUs) && void 0 !== uF ? uF : null === GF || void 0 === GF ? void 0 : GF.completeUntilUs) && void 0 !== AF ? AF : null,
                zF = function(FF) {
                  const cF = [...FF].sort(((FF, cF) => FF.index - cF.index)),
                    IF = [];
                  for (const KF of cF) {
                    if (0 === IF.length ? !KF.key : KF.index !== IF[0].index + IF.length) break;
                    IF.push(KF)
                  }
                  return IF
                }(null === YF ? rF : rF.filter((FF => FF.timestampUs >= YF))),
                BF = 0 === zF.length ? null : {
                  sequence: IF++,
                  header: {
                    ...iF,
                    firstTimestampUs: zF[0].timestampUs
                  },
                  chunks: zF
                };
              return {
                segmentId: iF.segmentId,
                landed: QF,
                tail: BF
              }
            })),
            nextSequence: IF
          }
        }(sF, cF),
        oF = function(FF, cF) {
          var IF;
          let KF = FF.dom.reduce(((FF, cF) => {
            let {
              sequence: IF
            } = cF;
            return Math.max(FF, IF + 1)
          }), null !== (IF = cF.nextDomSequence) && void 0 !== IF ? IF : 0);
          const sF = [...FF.domTails].sort(((FF, cF) => FF.chunkIndex - cF.chunkIndex || FF.fromChar - cF.fromChar)),
            AF = [];
          for (const uF of sF) {
            const FF = AF[AF.length - 1],
              cF = (null === FF || void 0 === FF ? void 0 : FF.chunkIndex) === uF.chunkIndex;
            uF.fromChar === (cF ? FF.text.length : 0) && (cF ? (FF.text += uF.text, FF.last = uF) : AF.push({
              chunkIndex: uF.chunkIndex,
              sequence: KF++,
              text: uF.text,
              last: uF
            }))
          }
          return {
            tails: AF,
            nextSequence: KF
          }
        }(sF, cF),
        rF = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: []
        };
      let GF = !1;
      const kF = async sF => {
        if (iF()) {
          const iF = await BF(FF, cF, uF);
          if ("retryLater" === sF && "uploaded" === iF) try {
            var AF;
            const IF = oF.tails.find((FF => {
                let {
                  chunkIndex: cF
                } = FF;
                return !rF.domTailChunks.includes(cF)
              })),
              KF = null !== (AF = null === IF || void 0 === IF ? void 0 : IF.sequence) && void 0 !== AF ? AF : oF.nextSequence;
            await FF.store.forgetSent({
              ...cF,
              nextVideoSequence: bF.nextSequence,
              nextDomSequence: KF
            }, rF)
          } catch (JF) {
            console.warn(`Session replay couldn't drop what it sent of ${cF.recordingId} from its journal.`, JF)
          }
          if ("refused" === iF && KF.size > 0) return {
            ...IF,
            outcome: "refused"
          }
        }
        return {
          ...IF,
          outcome: sF
        }
      };
      for (const {
          segmentId: BF,
          landed: SF,
          tail: VF
        }
        of bF.segments)
        if (!KF.has(BF)) {
          if (null !== SF && uF.videoSegments.push(SF), null !== VF) {
            const KF = await zF(FF, cF, {
              kind: "video",
              sequence: VF.sequence,
              contentType: "video/mp4",
              bytes: () => FF.mux(VF.header, VF.chunks)
            });
            if ("retryLater" === KF) return await kF(KF);
            "refused" === KF ? GF = !0 : (uF.videoSegments.push({
              sequence: VF.sequence,
              ...LF(VF.header, VF.chunks)
            }), IF.videoSegments++)
          }
          rF.videoSegmentIds.push(BF)
        } const QF = [...sF.telemetry].sort(((FF, cF) => FF.sequence - cF.sequence));
      for (const BF of QF) {
        const KF = BF.landed ? "uploaded" : await zF(FF, cF, {
          kind: "telemetry",
          sequence: BF.sequence,
          contentType: "application/octet-stream",
          bytes: async () => BF.bytes
        });
        if ("retryLater" === KF) return await kF(KF);
        rF.telemetrySequences.push(BF.sequence), "refused" !== KF ? (uF.telemetrySegments.push({
          sequence: BF.sequence,
          startMs: Math.round(BF.startMs),
          endMs: Math.round(BF.endMs)
        }), IF.telemetrySegments++) : GF = !0
      }
      const YF = [...sF.dom].sort(((FF, cF) => FF.sequence - cF.sequence));
      for (const {
          sequence: BF,
          chunk: SF,
          bytes: VF
        }
        of YF) {
        const KF = null === VF ? "uploaded" : await zF(FF, cF, {
          kind: "dom",
          sequence: BF,
          contentType: "application/octet-stream",
          bytes: async () => VF
        });
        if ("retryLater" === KF) return await kF(KF);
        rF.domSequences.push(BF), AF.push({
          sequence: BF,
          ...SF
        }), "uploaded" === KF && IF.domSegments++
      }
      for (const {
          chunkIndex: BF,
          sequence: SF,
          text: VF,
          last: tF
        }
        of oF.tails) {
        let KF;
        const sF = await zF(FF, cF, {
          kind: "dom",
          sequence: SF,
          contentType: "application/octet-stream",
          bytes: async () => (KF = await FF.packDom(VF), KF.bytes.buffer)
        });
        if ("retryLater" === sF) return await kF(sF);
        if (rF.domTailChunks.push(BF), "refused" === sF) {
          GF = !0;
          continue
        }
        const {
          bytes: uF,
          inflatedBytes: iF
        } = KF, {
          startMs: bF,
          endMs: oF,
          summary: QF
        } = tF;
        AF.push({
          sequence: SF,
          startMs: bF,
          endMs: oF,
          byteLength: uF.byteLength,
          summary: {
            ...QF,
            size: iF
          }
        }), IF.domSegments++
      }
      return KF.size > 0 ? await kF("retryLater") : iF() ? {
        ...IF,
        outcome: await BF(FF, cF, uF)
      } : GF ? {
        ...IF,
        outcome: "refused"
      } : IF
    }
    var PF = IF(42943),
      TF = IF(42952);
    async function dF() {
      const FF = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!kF.e.supported || void 0 === FF) return;
      const cF = new kF.e,
        IF = new PF.b,
        bF = new AF.d,
        oF = await async function(FF) {
          const cF = [];
          for (const KF of await FF.store.listRecordings()) {
            let sF = {
              recordingId: KF.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0
            };
            try {
              await FF.withLock(KF.recordingId, (async () => {
                const cF = (await FF.store.listRecordings()).find((FF => {
                  let {
                    recordingId: cF
                  } = FF;
                  return cF === KF.recordingId
                }));
                if (void 0 !== cF) {
                  try {
                    sF = await qF(FF, cF)
                  } catch (IF) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${KF.recordingId}; forgetting it.`, IF), sF = {
                      ...sF,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== sF.outcome && await FF.store.deleteRecording(KF.recordingId)
                } else sF = {
                  ...sF,
                  outcome: "nothing"
                }
              }))
            } catch (IF) {
              console.warn(`Session replay couldn't forget ${KF.recordingId}'s journal.`, IF)
            }
            cF.push(sF)
          }
          return cF
        }({
          store: cF,
          transportFor: FF => {
            var cF;
            return new TF.f((null !== (cF = FF.endpoints) && void 0 !== cF ? cF : (0, iF.b)()).segmentUploadUrl, {
              relay: IF.for(FF)
            })
          },
          postManifest: (FF, cF) => {
            var IF;
            return (0, GF.d)((null !== (IF = FF.endpoints) && void 0 !== IF ? IF : (0, iF.b)()).manifestUrl, cF)
          },
          withLock: async (cF, IF) => {
            await FF.request((0, QF.x)(cF), {
              ifAvailable: !0
            }, (async FF => {
              null !== FF && await IF()
            }))
          },
          mux: CF,
          packDom: FF => bF.pack(FF).catch((() => (0, uF.d)(FF))),
          releaseJoined: rF,
          nowMs: Date.now,
          lateUploadUntilMs: FF => {
            var cF;
            return null !== (cF = FF.lateUploadUntilMs) && void 0 !== cF ? cF : FF.expiresAtMs + KF.i
          },
          mayStartUpload: () => !0
        }).finally((() => {
          bF.close()
        }));
      for (const KF of oF) "live" !== KF.outcome && console.info(`Session replay: ${KF.outcome} what an earlier page load left of ${KF.recordingId} (${KF.videoSegments} video, ${KF.telemetrySegments} telemetry, ${KF.domSegments} page recording).`);
      0 === (await cF.listRecordings()).length && sF.g.removeItem(QF.q)
    }
  },
  43095: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);