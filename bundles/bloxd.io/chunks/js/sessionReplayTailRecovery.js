export const id = 71;
export const ids = [71];
export const modules = {
  43341: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      recoverReplayTails: () => QU
    });
    var tU = FU(43272),
      aU = FU(34),
      gU = FU(43254),
      pU = FU(43235),
      nU = FU(43267),
      NU = FU(1448);
    const dU = 35e3;
    async function AU(UU, uU, FU) {
      const tU = {
          token: UU.token,
          sequence: uU
        },
        aU = (0, NU.t)(dU),
        gU = void 0 === FU ? aU : (0, NU.n)([FU, aU]);
      let pU = !1;
      try {
        const uU = await fetch(UU.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(tU),
          signal: gU
        });
        if (503 === uU.status) {
          const {
            reason: UU
          } = await uU.json();
          pU = "release_retrying" === UU || "shutting_down" === UU
        }
        if (!uU.ok) throw new Error(`HTTP ${uU.status}`);
        const FU = await uU.json();
        return "stored" === FU.outcome ? FU.stored : null
      } catch (nU) {
        if (gU.aborted || pU) throw nU;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${uU}; uploading it from the journal.`, nU), null
      }
    }
    var oU = FU(43286),
      WU = FU(43316),
      KU = FU(6238),
      xU = FU(43295);
    async function LU(UU, uU, FU) {
      if (!UU.mayStartUpload()) return "retryLater";
      const {
        kind: tU,
        sequence: aU,
        contentType: gU
      } = FU;
      let pU;
      try {
        pU = await FU.bytes()
      } catch (nU) {
        return console.warn(`Session replay couldn't mux late ${tU} segment ${aU}; skipping it.`, nU), "refused"
      }
      try {
        const FU = UU.transportFor(uU),
          nU = await FU.requestPutUrl({
            uploadToken: uU.uploadToken,
            kind: tU,
            sequence: aU,
            contentType: gU,
            byteLength: pU.byteLength,
            late: !0
          });
        return "rejected" in nU ? (console.warn(`Session replay late ${tU} segment ${aU} refused: ${nU.reason}`), nU.retryable ? "retryLater" : "refused") : (await FU.put(nU.uploadUrl, pU, gU, nU.ifNoneMatch), "uploaded")
      } catch (nU) {
        return console.warn(`Session replay late ${tU} segment ${aU} upload failed; trying again later.`, nU), "retryLater"
      }
    }
    async function eU(UU, uU, FU) {
      var tU;
      const aU = UU.nowMs(),
        gU = (null !== (tU = FU.domSegments) && void 0 !== tU ? tU : []).filter((UU => UU.endMs <= aU));
      for (const pU of [...FU.videoSegments, ...FU.telemetrySegments, ...gU]) FU.endedAtMs = Math.max(FU.endedAtMs, pU.endMs);
      for (const pU of (0, xU.d)({
          uploadToken: uU.uploadToken,
          manifest: FU,
          creatorGrants: [],
          late: !0
        })) {
        const FU = await UU.postManifest(uU, pU);
        if ("uploaded" !== FU) return FU
      }
      return "uploaded"
    }
    var bU = FU(43348),
      qU = FU(43365),
      CU = FU(43414),
      vU = FU(43438),
      iU = FU(43425);
    class sU {
      constructor(UU, uU, FU, tU, aU) {
        this.frameDurationS = FU, this.onFragment = aU, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = uU, this.lastTimestampUs = uU;
        const gU = UU => {
          this.boxes.push(UU)
        };
        this.output = new bU.e({
          format: new qU.j({
            fastStart: "fragmented",
            minimumFragmentDuration: tU,
            onFtyp: gU,
            onMoov: gU,
            onMoof: gU,
            onMdat: UU => {
              gU(UU), this.fragmentDone()
            }
          }),
          target: new CU.e
        }), this.source = new vU.j(UU), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(UU, uU) {
        const FU = new Uint8Array(UU.byteLength);
        UU.copyTo(FU), this.addData(FU, UU.type, UU.timestamp, uU)
      }
      addData(UU, uU, FU, tU) {
        const aU = new iU.c(UU, uU, (FU - this.firstTimestampUs) / 1e6, this.frameDurationS),
          gU = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, FU), this.pending = this.pending.then((() => (this.addingTimestampUs = FU, this.source.add(aU, gU ? {
          decoderConfig: tU
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var UU;
        const uU = GU(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: uU,
          endUs: null !== (UU = this.addingTimestampUs) && void 0 !== UU ? UU : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function GU(UU) {
      const uU = new Uint8Array(UU.reduce(((UU, uU) => UU + uU.byteLength), 0));
      let FU = 0;
      for (const tU of UU) uU.set(tU, FU), FU += tU.byteLength;
      return uU
    }
    FU(43258);

    function PU(UU, uU, FU, tU) {
      const aU = UU / 1e3 + FU;
      return {
        startMs: aU,
        endMs: aU + uU / 1e3 + 1e3 / tU
      }
    }
    const hU = 2,
      EU = 18e5;

    function yU(UU, uU) {
      const FU = uU[uU.length - 1].timestampUs - UU.firstTimestampUs,
        {
          startMs: tU,
          endMs: aU
        } = PU(UU.firstTimestampUs, FU, UU.epochOffsetMs, UU.fps);
      return {
        startMs: Math.round(tU),
        endMs: Math.round(aU),
        width: UU.width,
        height: UU.height,
        codec: UU.codec
      }
    }
    async function cU(UU, uU) {
      const FU = [],
        tU = new sU(UU.containerCodec, UU.firstTimestampUs, 1 / UU.fps, hU, (UU => {
          let {
            bytes: uU
          } = UU;
          FU.push(uU)
        }));
      for (const aU of uU) tU.addData(aU.data, aU.key ? "key" : "delta", aU.timestampUs, UU.decoderConfig);
      return await tU.finish(), GU(FU).buffer
    }

    function zU(UU, uU, FU) {
      var tU;
      const aU = null === (tU = UU.videoProgress) || void 0 === tU ? void 0 : tU.find((UU => UU.segmentId === uU));
      return void 0 !== aU && (null === FU || aU.partsLanded > FU.partsLanded) ? aU : FU
    }
    const JU = 6e5;
    async function SU(UU, uU) {
      const FU = {
        recordingId: uU.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0
      };
      if (UU.nowMs() > UU.lateUploadUntilMs(uU) - JU) return {
        ...FU,
        outcome: "expired"
      };
      const tU = new Set;
      let aU;
      try {
        aU = await async function(UU, uU, FU, tU) {
          const {
            partJoiner: aU
          } = uU;
          if (void 0 === aU) return FU;
          const gU = UU.nowMs() > uU.manifest.endedAtMs + EU,
            pU = new Map;
          for (const {
              header: NU,
              sequence: dU,
              progress: AU
            }
            of FU.video)
            if (null !== dU && null === zU(uU, NU.segmentId, AU)) {
              let uU;
              try {
                uU = await UU.releaseJoined(aU, dU)
              } catch (nU) {
                if (!gU) {
                  tU.add(NU.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${dU} in time; uploading it from the journal.`, nU), uU = null
              }
              null !== uU && pU.set(NU.segmentId, uU)
            } return {
            ...FU,
            joined: pU
          }
        }(UU, uU, await UU.store.read(uU), tU)
      } catch (bU) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${uU.recordingId}; trying again later.`, bU), {
          ...FU,
          outcome: "retryLater"
        }
      }
      const gU = [],
        pU = {
          ...uU.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...aU.dom.length + aU.domTails.length > 0 ? {
            domSegments: gU
          } : {}
        },
        nU = () => pU.videoSegments.length + pU.telemetrySegments.length + gU.length > 0,
        NU = function(UU, uU) {
          let FU = UU.video.reduce(((UU, uU) => {
            let {
              sequence: FU
            } = uU;
            return null === FU ? UU : Math.max(UU, FU + 1)
          }), uU.nextVideoSequence);
          return {
            segments: [...UU.video].sort(((UU, uU) => UU.header.segmentId - uU.header.segmentId)).map((tU => {
              var aU, gU, pU;
              let {
                header: nU,
                sequence: NU,
                progress: dU,
                chunks: AU
              } = tU;
              const oU = zU(uU, nU.segmentId, dU),
                WU = null === (aU = UU.joined) || void 0 === aU ? void 0 : aU.get(nU.segmentId),
                KU = null !== NU && void 0 !== WU ? {
                  sequence: NU,
                  ...WU.meta
                } : null !== NU && null !== oU ? {
                  sequence: NU,
                  ...oU.meta,
                  startMs: Math.round(oU.meta.startMs),
                  endMs: Math.round(oU.meta.endMs),
                  parts: oU.partsLanded
                } : null,
                xU = null !== (gU = null !== (pU = null === WU || void 0 === WU ? void 0 : WU.completeUntilUs) && void 0 !== pU ? pU : null === oU || void 0 === oU ? void 0 : oU.completeUntilUs) && void 0 !== gU ? gU : null,
                LU = function(UU) {
                  const uU = [...UU].sort(((UU, uU) => UU.index - uU.index)),
                    FU = [];
                  for (const tU of uU) {
                    if (0 === FU.length ? !tU.key : tU.index !== FU[0].index + FU.length) break;
                    FU.push(tU)
                  }
                  return FU
                }(null === xU ? AU : AU.filter((UU => UU.timestampUs >= xU))),
                eU = 0 === LU.length ? null : {
                  sequence: FU++,
                  header: {
                    ...nU,
                    firstTimestampUs: LU[0].timestampUs
                  },
                  chunks: LU
                };
              return {
                segmentId: nU.segmentId,
                landed: KU,
                tail: eU
              }
            })),
            nextSequence: FU
          }
        }(aU, uU),
        dU = function(UU, uU) {
          var FU;
          let tU = UU.dom.reduce(((UU, uU) => {
            let {
              sequence: FU
            } = uU;
            return Math.max(UU, FU + 1)
          }), null !== (FU = uU.nextDomSequence) && void 0 !== FU ? FU : 0);
          const aU = [...UU.domTails].sort(((UU, uU) => UU.chunkIndex - uU.chunkIndex || UU.fromChar - uU.fromChar)),
            gU = [];
          for (const pU of aU) {
            const UU = gU[gU.length - 1],
              uU = (null === UU || void 0 === UU ? void 0 : UU.chunkIndex) === pU.chunkIndex;
            pU.fromChar === (uU ? UU.text.length : 0) && (uU ? (UU.text += pU.text, UU.last = pU) : gU.push({
              chunkIndex: pU.chunkIndex,
              sequence: tU++,
              text: pU.text,
              last: pU
            }))
          }
          return {
            tails: gU,
            nextSequence: tU
          }
        }(aU, uU),
        AU = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: []
        };
      let oU = !1;
      const WU = async aU => {
        if (nU()) {
          const nU = await eU(UU, uU, pU);
          if ("retryLater" === aU && "uploaded" === nU) try {
            var gU;
            const FU = dU.tails.find((UU => {
                let {
                  chunkIndex: uU
                } = UU;
                return !AU.domTailChunks.includes(uU)
              })),
              tU = null !== (gU = null === FU || void 0 === FU ? void 0 : FU.sequence) && void 0 !== gU ? gU : dU.nextSequence;
            await UU.store.forgetSent({
              ...uU,
              nextVideoSequence: NU.nextSequence,
              nextDomSequence: tU
            }, AU)
          } catch (bU) {
            console.warn(`Session replay couldn't drop what it sent of ${uU.recordingId} from its journal.`, bU)
          }
          if ("refused" === nU && tU.size > 0) return {
            ...FU,
            outcome: "refused"
          }
        }
        return {
          ...FU,
          outcome: aU
        }
      };
      for (const {
          segmentId: eU,
          landed: qU,
          tail: CU
        }
        of NU.segments)
        if (!tU.has(eU)) {
          if (null !== qU && pU.videoSegments.push(qU), null !== CU) {
            const tU = await LU(UU, uU, {
              kind: "video",
              sequence: CU.sequence,
              contentType: "video/mp4",
              bytes: () => UU.mux(CU.header, CU.chunks)
            });
            if ("retryLater" === tU) return await WU(tU);
            "refused" === tU ? oU = !0 : (pU.videoSegments.push({
              sequence: CU.sequence,
              ...yU(CU.header, CU.chunks)
            }), FU.videoSegments++)
          }
          AU.videoSegmentIds.push(eU)
        } const KU = [...aU.telemetry].sort(((UU, uU) => UU.sequence - uU.sequence));
      for (const eU of KU) {
        const tU = eU.landed ? "uploaded" : await LU(UU, uU, {
          kind: "telemetry",
          sequence: eU.sequence,
          contentType: "application/octet-stream",
          bytes: async () => eU.bytes
        });
        if ("retryLater" === tU) return await WU(tU);
        AU.telemetrySequences.push(eU.sequence), "refused" !== tU ? (pU.telemetrySegments.push({
          sequence: eU.sequence,
          startMs: Math.round(eU.startMs),
          endMs: Math.round(eU.endMs)
        }), FU.telemetrySegments++) : oU = !0
      }
      const xU = [...aU.dom].sort(((UU, uU) => UU.sequence - uU.sequence));
      for (const {
          sequence: eU,
          chunk: qU,
          bytes: CU
        }
        of xU) {
        const tU = null === CU ? "uploaded" : await LU(UU, uU, {
          kind: "dom",
          sequence: eU,
          contentType: "application/octet-stream",
          bytes: async () => CU
        });
        if ("retryLater" === tU) return await WU(tU);
        AU.domSequences.push(eU), gU.push({
          sequence: eU,
          ...qU
        }), "uploaded" === tU && FU.domSegments++
      }
      for (const {
          chunkIndex: eU,
          sequence: qU,
          text: CU,
          last: vU
        }
        of dU.tails) {
        let tU;
        const aU = await LU(UU, uU, {
          kind: "dom",
          sequence: qU,
          contentType: "application/octet-stream",
          bytes: async () => (tU = await UU.packDom(CU), tU.bytes.buffer)
        });
        if ("retryLater" === aU) return await WU(aU);
        if (AU.domTailChunks.push(eU), "refused" === aU) {
          oU = !0;
          continue
        }
        const {
          bytes: pU,
          inflatedBytes: nU
        } = tU, {
          startMs: NU,
          endMs: dU,
          summary: KU
        } = vU;
        gU.push({
          sequence: qU,
          startMs: NU,
          endMs: dU,
          byteLength: pU.byteLength,
          summary: {
            ...KU,
            size: nU
          }
        }), FU.domSegments++
      }
      return tU.size > 0 ? await WU("retryLater") : nU() ? {
        ...FU,
        outcome: await eU(UU, uU, pU)
      } : oU ? {
        ...FU,
        outcome: "refused"
      } : FU
    }
    var ZU = FU(43297),
      jU = FU(43303);
    async function QU() {
      const UU = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!WU.e.supported || void 0 === UU) return;
      const uU = new WU.e,
        FU = new ZU.d,
        NU = new gU.b,
        dU = await async function(UU) {
          const uU = [];
          for (const tU of await UU.store.listRecordings()) {
            let aU = {
              recordingId: tU.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0
            };
            try {
              await UU.withLock(tU.recordingId, (async () => {
                const uU = (await UU.store.listRecordings()).find((UU => {
                  let {
                    recordingId: uU
                  } = UU;
                  return uU === tU.recordingId
                }));
                if (void 0 !== uU) {
                  try {
                    aU = await SU(UU, uU)
                  } catch (FU) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${tU.recordingId}; forgetting it.`, FU), aU = {
                      ...aU,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== aU.outcome && await UU.store.deleteRecording(tU.recordingId)
                } else aU = {
                  ...aU,
                  outcome: "nothing"
                }
              }))
            } catch (FU) {
              console.warn(`Session replay couldn't forget ${tU.recordingId}'s journal.`, FU)
            }
            uU.push(aU)
          }
          return uU
        }({
          store: uU,
          transportFor: UU => {
            var uU;
            return new jU.i((null !== (uU = UU.endpoints) && void 0 !== uU ? uU : (0, nU.e)()).segmentUploadUrl, {
              relay: FU.for(UU)
            })
          },
          postManifest: (UU, uU) => {
            var FU;
            return (0, oU.e)((null !== (FU = UU.endpoints) && void 0 !== FU ? FU : (0, nU.e)()).manifestUrl, uU)
          },
          withLock: async (uU, FU) => {
            await UU.request((0, KU.t)(uU), {
              ifAvailable: !0
            }, (async UU => {
              null !== UU && await FU()
            }))
          },
          mux: cU,
          packDom: UU => NU.pack(UU).catch((() => (0, pU.e)(UU))),
          releaseJoined: AU,
          nowMs: Date.now,
          lateUploadUntilMs: UU => {
            var uU;
            return null !== (uU = UU.lateUploadUntilMs) && void 0 !== uU ? uU : UU.expiresAtMs + tU.f
          },
          mayStartUpload: () => !0
        }).finally((() => {
          NU.close()
        }));
      for (const tU of dU) "live" !== tU.outcome && console.info(`Session replay: ${tU.outcome} what an earlier page load left of ${tU.recordingId} (${tU.videoSegments} video, ${tU.telemetrySegments} telemetry, ${tU.domSegments} page recording).`);
      0 === (await uU.listRecordings()).length && aU.g.removeItem(KU.l)
    }
  },
  43422: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);