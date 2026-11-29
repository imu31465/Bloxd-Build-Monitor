export const id = 65;
export const ids = [65];
export const modules = {
  41511: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      recoverReplayTails: () => yX
    });
    var fX = CX(41445),
      aX = CX(34),
      nX = CX(41431),
      AX = CX(41417),
      oX = CX(41438),
      iX = CX(1298);
    const LX = 35e3;
    async function cX(XX, RX, CX) {
      const fX = {
          token: XX.token,
          sequence: RX
        },
        aX = (0, iX.u)(LX),
        nX = void 0 === CX ? aX : (0, iX.o)([CX, aX]);
      let AX = !1;
      try {
        const RX = await fetch(XX.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(fX),
          signal: nX
        });
        if (503 === RX.status) {
          const {
            reason: XX
          } = await RX.json();
          AX = "release_retrying" === XX || "shutting_down" === XX
        }
        if (!RX.ok) throw new Error(`HTTP ${RX.status}`);
        const CX = await RX.json();
        return "stored" === CX.outcome ? CX.stored : null
      } catch (oX) {
        if (nX.aborted || AX) throw oX;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${RX}; uploading it from the journal.`, oX), null
      }
    }
    var dX = CX(41467),
      hX = CX(41485),
      PX = CX(5393),
      GX = CX(41469);
    async function NX(XX, RX, CX) {
      if (!XX.mayStartUpload()) return "retryLater";
      const {
        kind: fX,
        sequence: aX,
        contentType: nX
      } = CX;
      let AX;
      try {
        AX = await CX.bytes()
      } catch (oX) {
        return console.warn(`Session replay couldn't mux late ${fX} segment ${aX}; skipping it.`, oX), "refused"
      }
      try {
        const CX = XX.transportFor(RX),
          oX = await CX.requestPutUrl({
            uploadToken: RX.uploadToken,
            kind: fX,
            sequence: aX,
            contentType: nX,
            byteLength: AX.byteLength,
            late: !0
          });
        return "rejected" in oX ? (console.warn(`Session replay late ${fX} segment ${aX} refused: ${oX.reason}`), oX.retryable ? "retryLater" : "refused") : (await CX.put(oX.uploadUrl, AX, nX, oX.ifNoneMatch), "uploaded")
      } catch (oX) {
        return console.warn(`Session replay late ${fX} segment ${aX} upload failed; trying again later.`, oX), "retryLater"
      }
    }
    async function eX(XX, RX, CX) {
      var fX;
      const aX = XX.nowMs(),
        nX = (null !== (fX = CX.domSegments) && void 0 !== fX ? fX : []).filter((XX => XX.endMs <= aX));
      for (const AX of [...CX.videoSegments, ...CX.telemetrySegments, ...nX]) CX.endedAtMs = Math.max(CX.endedAtMs, AX.endMs);
      for (const AX of (0, GX.i)({
          uploadToken: RX.uploadToken,
          manifest: CX,
          creatorGrants: [],
          late: !0
        })) {
        const CX = await XX.postManifest(RX, AX);
        if ("uploaded" !== CX) return CX
      }
      return "uploaded"
    }
    var bX = CX(41513),
      QX = CX(41528),
      TX = CX(41588),
      uX = CX(41615),
      jX = CX(41603);
    class SX {
      constructor(XX, RX, CX, fX, aX) {
        this.frameDurationS = CX, this.onFragment = aX, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = RX, this.lastTimestampUs = RX;
        const nX = XX => {
          this.boxes.push(XX)
        };
        this.output = new bX.d({
          format: new QX.i({
            fastStart: "fragmented",
            minimumFragmentDuration: fX,
            onFtyp: nX,
            onMoov: nX,
            onMoof: nX,
            onMdat: XX => {
              nX(XX), this.fragmentDone()
            }
          }),
          target: new TX.h
        }), this.source = new uX.g(XX), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(XX, RX) {
        const CX = new Uint8Array(XX.byteLength);
        XX.copyTo(CX), this.addData(CX, XX.type, XX.timestamp, RX)
      }
      addData(XX, RX, CX, fX) {
        const aX = new jX.e(XX, RX, (CX - this.firstTimestampUs) / 1e6, this.frameDurationS),
          nX = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, CX), this.pending = this.pending.then((() => (this.addingTimestampUs = CX, this.source.add(aX, nX ? {
          decoderConfig: fX
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var XX;
        const RX = zX(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: RX,
          endUs: null !== (XX = this.addingTimestampUs) && void 0 !== XX ? XX : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function zX(XX) {
      const RX = new Uint8Array(XX.reduce(((XX, RX) => XX + RX.byteLength), 0));
      let CX = 0;
      for (const fX of XX) RX.set(fX, CX), CX += fX.byteLength;
      return RX
    }
    CX(41463);

    function WX(XX, RX, CX, fX) {
      const aX = XX / 1e3 + CX;
      return {
        startMs: aX,
        endMs: aX + RX / 1e3 + 1e3 / fX
      }
    }
    const ZX = 2,
      JX = 18e5;

    function pX(XX, RX) {
      const CX = RX[RX.length - 1].timestampUs - XX.firstTimestampUs,
        {
          startMs: fX,
          endMs: aX
        } = WX(XX.firstTimestampUs, CX, XX.epochOffsetMs, XX.fps);
      return {
        startMs: Math.round(fX),
        endMs: Math.round(aX),
        width: XX.width,
        height: XX.height,
        codec: XX.codec
      }
    }
    async function BX(XX, RX) {
      const CX = [],
        fX = new SX(XX.containerCodec, XX.firstTimestampUs, 1 / XX.fps, ZX, (XX => {
          let {
            bytes: RX
          } = XX;
          CX.push(RX)
        }));
      for (const aX of RX) fX.addData(aX.data, aX.key ? "key" : "delta", aX.timestampUs, XX.decoderConfig);
      return await fX.finish(), zX(CX).buffer
    }

    function VX(XX, RX, CX) {
      var fX;
      const aX = null === (fX = XX.videoProgress) || void 0 === fX ? void 0 : fX.find((XX => XX.segmentId === RX));
      return void 0 !== aX && (null === CX || aX.partsLanded > CX.partsLanded) ? aX : CX
    }
    const MX = 6e5;
    async function UX(XX, RX) {
      const CX = {
        recordingId: RX.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0
      };
      if (XX.nowMs() > XX.lateUploadUntilMs(RX) - MX) return {
        ...CX,
        outcome: "expired"
      };
      const fX = new Set;
      let aX;
      try {
        aX = await async function(XX, RX, CX, fX) {
          const {
            partJoiner: aX
          } = RX;
          if (void 0 === aX) return CX;
          const nX = XX.nowMs() > RX.manifest.endedAtMs + JX,
            AX = new Map;
          for (const {
              header: iX,
              sequence: LX,
              progress: cX
            }
            of CX.video)
            if (null !== LX && null === VX(RX, iX.segmentId, cX)) {
              let RX;
              try {
                RX = await XX.releaseJoined(aX, LX)
              } catch (oX) {
                if (!nX) {
                  fX.add(iX.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${LX} in time; uploading it from the journal.`, oX), RX = null
              }
              null !== RX && AX.set(iX.segmentId, RX)
            } return {
            ...CX,
            joined: AX
          }
        }(XX, RX, await XX.store.read(RX), fX)
      } catch (bX) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${RX.recordingId}; trying again later.`, bX), {
          ...CX,
          outcome: "retryLater"
        }
      }
      const nX = [],
        AX = {
          ...RX.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...aX.dom.length + aX.domTails.length > 0 ? {
            domSegments: nX
          } : {}
        },
        oX = () => AX.videoSegments.length + AX.telemetrySegments.length + nX.length > 0,
        iX = function(XX, RX) {
          let CX = XX.video.reduce(((XX, RX) => {
            let {
              sequence: CX
            } = RX;
            return null === CX ? XX : Math.max(XX, CX + 1)
          }), RX.nextVideoSequence);
          return {
            segments: [...XX.video].sort(((XX, RX) => XX.header.segmentId - RX.header.segmentId)).map((fX => {
              var aX, nX, AX;
              let {
                header: oX,
                sequence: iX,
                progress: LX,
                chunks: cX
              } = fX;
              const dX = VX(RX, oX.segmentId, LX),
                hX = null === (aX = XX.joined) || void 0 === aX ? void 0 : aX.get(oX.segmentId),
                PX = null !== iX && void 0 !== hX ? {
                  sequence: iX,
                  ...hX.meta
                } : null !== iX && null !== dX ? {
                  sequence: iX,
                  ...dX.meta,
                  startMs: Math.round(dX.meta.startMs),
                  endMs: Math.round(dX.meta.endMs),
                  parts: dX.partsLanded
                } : null,
                GX = null !== (nX = null !== (AX = null === hX || void 0 === hX ? void 0 : hX.completeUntilUs) && void 0 !== AX ? AX : null === dX || void 0 === dX ? void 0 : dX.completeUntilUs) && void 0 !== nX ? nX : null,
                NX = function(XX) {
                  const RX = [...XX].sort(((XX, RX) => XX.index - RX.index)),
                    CX = [];
                  for (const fX of RX) {
                    if (0 === CX.length ? !fX.key : fX.index !== CX[0].index + CX.length) break;
                    CX.push(fX)
                  }
                  return CX
                }(null === GX ? cX : cX.filter((XX => XX.timestampUs >= GX))),
                eX = 0 === NX.length ? null : {
                  sequence: CX++,
                  header: {
                    ...oX,
                    firstTimestampUs: NX[0].timestampUs
                  },
                  chunks: NX
                };
              return {
                segmentId: oX.segmentId,
                landed: PX,
                tail: eX
              }
            })),
            nextSequence: CX
          }
        }(aX, RX),
        LX = function(XX, RX) {
          var CX;
          let fX = XX.dom.reduce(((XX, RX) => {
            let {
              sequence: CX
            } = RX;
            return Math.max(XX, CX + 1)
          }), null !== (CX = RX.nextDomSequence) && void 0 !== CX ? CX : 0);
          const aX = [...XX.domTails].sort(((XX, RX) => XX.chunkIndex - RX.chunkIndex || XX.fromChar - RX.fromChar)),
            nX = [];
          for (const AX of aX) {
            const XX = nX[nX.length - 1],
              RX = (null === XX || void 0 === XX ? void 0 : XX.chunkIndex) === AX.chunkIndex;
            AX.fromChar === (RX ? XX.text.length : 0) && (RX ? (XX.text += AX.text, XX.last = AX) : nX.push({
              chunkIndex: AX.chunkIndex,
              sequence: fX++,
              text: AX.text,
              last: AX
            }))
          }
          return {
            tails: nX,
            nextSequence: fX
          }
        }(aX, RX),
        cX = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: []
        };
      let dX = !1;
      const hX = async aX => {
        if (oX()) {
          const oX = await eX(XX, RX, AX);
          if ("retryLater" === aX && "uploaded" === oX) try {
            var nX;
            const CX = LX.tails.find((XX => {
                let {
                  chunkIndex: RX
                } = XX;
                return !cX.domTailChunks.includes(RX)
              })),
              fX = null !== (nX = null === CX || void 0 === CX ? void 0 : CX.sequence) && void 0 !== nX ? nX : LX.nextSequence;
            await XX.store.forgetSent({
              ...RX,
              nextVideoSequence: iX.nextSequence,
              nextDomSequence: fX
            }, cX)
          } catch (bX) {
            console.warn(`Session replay couldn't drop what it sent of ${RX.recordingId} from its journal.`, bX)
          }
          if ("refused" === oX && fX.size > 0) return {
            ...CX,
            outcome: "refused"
          }
        }
        return {
          ...CX,
          outcome: aX
        }
      };
      for (const {
          segmentId: eX,
          landed: QX,
          tail: TX
        }
        of iX.segments)
        if (!fX.has(eX)) {
          if (null !== QX && AX.videoSegments.push(QX), null !== TX) {
            const fX = await NX(XX, RX, {
              kind: "video",
              sequence: TX.sequence,
              contentType: "video/mp4",
              bytes: () => XX.mux(TX.header, TX.chunks)
            });
            if ("retryLater" === fX) return await hX(fX);
            "refused" === fX ? dX = !0 : (AX.videoSegments.push({
              sequence: TX.sequence,
              ...pX(TX.header, TX.chunks)
            }), CX.videoSegments++)
          }
          cX.videoSegmentIds.push(eX)
        } const PX = [...aX.telemetry].sort(((XX, RX) => XX.sequence - RX.sequence));
      for (const eX of PX) {
        const fX = eX.landed ? "uploaded" : await NX(XX, RX, {
          kind: "telemetry",
          sequence: eX.sequence,
          contentType: "application/octet-stream",
          bytes: async () => eX.bytes
        });
        if ("retryLater" === fX) return await hX(fX);
        cX.telemetrySequences.push(eX.sequence), "refused" !== fX ? (AX.telemetrySegments.push({
          sequence: eX.sequence,
          startMs: Math.round(eX.startMs),
          endMs: Math.round(eX.endMs)
        }), CX.telemetrySegments++) : dX = !0
      }
      const GX = [...aX.dom].sort(((XX, RX) => XX.sequence - RX.sequence));
      for (const {
          sequence: eX,
          chunk: QX,
          bytes: TX
        }
        of GX) {
        const fX = null === TX ? "uploaded" : await NX(XX, RX, {
          kind: "dom",
          sequence: eX,
          contentType: "application/octet-stream",
          bytes: async () => TX
        });
        if ("retryLater" === fX) return await hX(fX);
        cX.domSequences.push(eX), nX.push({
          sequence: eX,
          ...QX
        }), "uploaded" === fX && CX.domSegments++
      }
      for (const {
          chunkIndex: eX,
          sequence: QX,
          text: TX,
          last: uX
        }
        of LX.tails) {
        let fX;
        const aX = await NX(XX, RX, {
          kind: "dom",
          sequence: QX,
          contentType: "application/octet-stream",
          bytes: async () => (fX = await XX.packDom(TX), fX.bytes.buffer)
        });
        if ("retryLater" === aX) return await hX(aX);
        if (cX.domTailChunks.push(eX), "refused" === aX) {
          dX = !0;
          continue
        }
        const {
          bytes: AX,
          inflatedBytes: oX
        } = fX, {
          startMs: iX,
          endMs: LX,
          summary: PX
        } = uX;
        nX.push({
          sequence: QX,
          startMs: iX,
          endMs: LX,
          byteLength: AX.byteLength,
          summary: {
            ...PX,
            size: oX
          }
        }), CX.domSegments++
      }
      return fX.size > 0 ? await hX("retryLater") : oX() ? {
        ...CX,
        outcome: await eX(XX, RX, AX)
      } : dX ? {
        ...CX,
        outcome: "refused"
      } : CX
    }
    var FX = CX(41454),
      xX = CX(41472);
    async function yX() {
      const XX = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!hX.d.supported || void 0 === XX) return;
      const RX = new hX.d,
        CX = new FX.d,
        iX = new nX.b,
        LX = await async function(XX) {
          const RX = [];
          for (const fX of await XX.store.listRecordings()) {
            let aX = {
              recordingId: fX.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0
            };
            try {
              await XX.withLock(fX.recordingId, (async () => {
                const RX = (await XX.store.listRecordings()).find((XX => {
                  let {
                    recordingId: RX
                  } = XX;
                  return RX === fX.recordingId
                }));
                if (void 0 !== RX) {
                  try {
                    aX = await UX(XX, RX)
                  } catch (CX) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${fX.recordingId}; forgetting it.`, CX), aX = {
                      ...aX,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== aX.outcome && await XX.store.deleteRecording(fX.recordingId)
                } else aX = {
                  ...aX,
                  outcome: "nothing"
                }
              }))
            } catch (CX) {
              console.warn(`Session replay couldn't forget ${fX.recordingId}'s journal.`, CX)
            }
            RX.push(aX)
          }
          return RX
        }({
          store: RX,
          transportFor: XX => {
            var RX;
            return new xX.d((null !== (RX = XX.endpoints) && void 0 !== RX ? RX : (0, oX.e)()).segmentUploadUrl, {
              relay: CX.for(XX)
            })
          },
          postManifest: (XX, RX) => {
            var CX;
            return (0, dX.e)((null !== (CX = XX.endpoints) && void 0 !== CX ? CX : (0, oX.e)()).manifestUrl, RX)
          },
          withLock: async (RX, CX) => {
            await XX.request((0, PX.q)(RX), {
              ifAvailable: !0
            }, (async XX => {
              null !== XX && await CX()
            }))
          },
          mux: BX,
          packDom: XX => iX.pack(XX).catch((() => (0, AX.e)(XX))),
          releaseJoined: cX,
          nowMs: Date.now,
          lateUploadUntilMs: XX => {
            var RX;
            return null !== (RX = XX.lateUploadUntilMs) && void 0 !== RX ? RX : XX.expiresAtMs + fX.e
          },
          mayStartUpload: () => !0
        }).finally((() => {
          iX.close()
        }));
      for (const fX of LX) "live" !== fX.outcome && console.info(`Session replay: ${fX.outcome} what an earlier page load left of ${fX.recordingId} (${fX.videoSegments} video, ${fX.telemetrySegments} telemetry, ${fX.domSegments} page recording).`);
      0 === (await RX.listRecordings()).length && aX.k.removeItem(PX.i)
    }
  },
  41594: () => {}
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);