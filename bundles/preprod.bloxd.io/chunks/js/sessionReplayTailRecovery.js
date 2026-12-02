export const id = 68;
export const ids = [68];
export const modules = {
  42884: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      recoverReplayTails: () => uV
    });
    var tV = PV(42803),
      pV = PV(42),
      fV = PV(42790),
      IV = PV(42775),
      SV = PV(42798),
      gV = PV(1360);
    const jV = 35e3;
    async function ZV(VV, XV, PV) {
      const tV = {
          token: VV.token,
          sequence: XV
        },
        pV = (0, gV.z)(jV),
        fV = void 0 === PV ? pV : (0, gV.o)([PV, pV]);
      let IV = !1;
      try {
        const XV = await fetch(VV.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(tV),
          signal: fV
        });
        if (503 === XV.status) {
          const {
            reason: VV
          } = await XV.json();
          IV = "release_retrying" === VV || "shutting_down" === VV
        }
        if (!XV.ok) throw new Error(`HTTP ${XV.status}`);
        const PV = await XV.json();
        return "stored" === PV.outcome ? PV.stored : null
      } catch (SV) {
        if (fV.aborted || IV) throw SV;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${XV}; uploading it from the journal.`, SV), null
      }
    }
    var cV = PV(42815),
      bV = PV(42849),
      kV = PV(6045),
      LV = PV(42819);
    async function TV(VV, XV, PV) {
      if (!VV.mayStartUpload()) return "retryLater";
      const {
        kind: tV,
        sequence: pV,
        contentType: fV
      } = PV;
      let IV;
      try {
        IV = await PV.bytes()
      } catch (SV) {
        return console.warn(`Session replay couldn't mux late ${tV} segment ${pV}; skipping it.`, SV), "refused"
      }
      try {
        const PV = VV.transportFor(XV),
          SV = await PV.requestPutUrl({
            uploadToken: XV.uploadToken,
            kind: tV,
            sequence: pV,
            contentType: fV,
            byteLength: IV.byteLength,
            late: !0
          });
        return "rejected" in SV ? (console.warn(`Session replay late ${tV} segment ${pV} refused: ${SV.reason}`), SV.retryable ? "retryLater" : "refused") : (await PV.put(SV.uploadUrl, IV, fV, SV.ifNoneMatch), "uploaded")
      } catch (SV) {
        return console.warn(`Session replay late ${tV} segment ${pV} upload failed; trying again later.`, SV), "retryLater"
      }
    }
    async function wV(VV, XV, PV) {
      var tV;
      const pV = VV.nowMs(),
        fV = (null !== (tV = PV.domSegments) && void 0 !== tV ? tV : []).filter((VV => VV.endMs <= pV));
      for (const IV of [...PV.videoSegments, ...PV.telemetrySegments, ...fV]) PV.endedAtMs = Math.max(PV.endedAtMs, IV.endMs);
      for (const IV of (0, LV.f)({
          uploadToken: XV.uploadToken,
          manifest: PV,
          creatorGrants: [],
          late: !0
        })) {
        const PV = await VV.postManifest(XV, IV);
        if ("uploaded" !== PV) return PV
      }
      return "uploaded"
    }
    var nV = PV(42892),
      eV = PV(42911),
      sV = PV(42950),
      YV = PV(42981),
      UV = PV(42963);
    class CV {
      constructor(VV, XV, PV, tV, pV) {
        this.frameDurationS = PV, this.onFragment = pV, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = XV, this.lastTimestampUs = XV;
        const fV = VV => {
          this.boxes.push(VV)
        };
        this.output = new nV.b({
          format: new eV.h({
            fastStart: "fragmented",
            minimumFragmentDuration: tV,
            onFtyp: fV,
            onMoov: fV,
            onMoof: fV,
            onMdat: VV => {
              fV(VV), this.fragmentDone()
            }
          }),
          target: new sV.d
        }), this.source = new YV.i(VV), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(VV, XV) {
        const PV = new Uint8Array(VV.byteLength);
        VV.copyTo(PV), this.addData(PV, VV.type, VV.timestamp, XV)
      }
      addData(VV, XV, PV, tV) {
        const pV = new UV.c(VV, XV, (PV - this.firstTimestampUs) / 1e6, this.frameDurationS),
          fV = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, PV), this.pending = this.pending.then((() => (this.addingTimestampUs = PV, this.source.add(pV, fV ? {
          decoderConfig: tV
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var VV;
        const XV = lV(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: XV,
          endUs: null !== (VV = this.addingTimestampUs) && void 0 !== VV ? VV : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function lV(VV) {
      const XV = new Uint8Array(VV.reduce(((VV, XV) => VV + XV.byteLength), 0));
      let PV = 0;
      for (const tV of VV) XV.set(tV, PV), PV += tV.byteLength;
      return XV
    }
    PV(42796);

    function EV(VV, XV, PV, tV) {
      const pV = VV / 1e3 + PV;
      return {
        startMs: pV,
        endMs: pV + XV / 1e3 + 1e3 / tV
      }
    }
    const OV = 2,
      FV = 18e5;

    function KV(VV, XV) {
      const PV = XV[XV.length - 1].timestampUs - VV.firstTimestampUs,
        {
          startMs: tV,
          endMs: pV
        } = EV(VV.firstTimestampUs, PV, VV.epochOffsetMs, VV.fps);
      return {
        startMs: Math.round(tV),
        endMs: Math.round(pV),
        width: VV.width,
        height: VV.height,
        codec: VV.codec
      }
    }
    async function rV(VV, XV) {
      const PV = [],
        tV = new CV(VV.containerCodec, VV.firstTimestampUs, 1 / VV.fps, OV, (VV => {
          let {
            bytes: XV
          } = VV;
          PV.push(XV)
        }));
      for (const pV of XV) tV.addData(pV.data, pV.key ? "key" : "delta", pV.timestampUs, VV.decoderConfig);
      return await tV.finish(), lV(PV).buffer
    }

    function WV(VV, XV, PV) {
      var tV;
      const pV = null === (tV = VV.videoProgress) || void 0 === tV ? void 0 : tV.find((VV => VV.segmentId === XV));
      return void 0 !== pV && (null === PV || pV.partsLanded > PV.partsLanded) ? pV : PV
    }
    const dV = 6e5;
    async function aV(VV, XV) {
      const PV = {
        recordingId: XV.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0
      };
      if (VV.nowMs() > VV.lateUploadUntilMs(XV) - dV) return {
        ...PV,
        outcome: "expired"
      };
      const tV = new Set;
      let pV;
      try {
        pV = await async function(VV, XV, PV, tV) {
          const {
            partJoiner: pV
          } = XV;
          if (void 0 === pV) return PV;
          const fV = VV.nowMs() > XV.manifest.endedAtMs + FV,
            IV = new Map;
          for (const {
              header: gV,
              sequence: jV,
              progress: ZV
            }
            of PV.video)
            if (null !== jV && null === WV(XV, gV.segmentId, ZV)) {
              let XV;
              try {
                XV = await VV.releaseJoined(pV, jV)
              } catch (SV) {
                if (!fV) {
                  tV.add(gV.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${jV} in time; uploading it from the journal.`, SV), XV = null
              }
              null !== XV && IV.set(gV.segmentId, XV)
            } return {
            ...PV,
            joined: IV
          }
        }(VV, XV, await VV.store.read(XV), tV)
      } catch (nV) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${XV.recordingId}; trying again later.`, nV), {
          ...PV,
          outcome: "retryLater"
        }
      }
      const fV = [],
        IV = {
          ...XV.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...pV.dom.length + pV.domTails.length > 0 ? {
            domSegments: fV
          } : {}
        },
        SV = () => IV.videoSegments.length + IV.telemetrySegments.length + fV.length > 0,
        gV = function(VV, XV) {
          let PV = VV.video.reduce(((VV, XV) => {
            let {
              sequence: PV
            } = XV;
            return null === PV ? VV : Math.max(VV, PV + 1)
          }), XV.nextVideoSequence);
          return {
            segments: [...VV.video].sort(((VV, XV) => VV.header.segmentId - XV.header.segmentId)).map((tV => {
              var pV, fV, IV;
              let {
                header: SV,
                sequence: gV,
                progress: jV,
                chunks: ZV
              } = tV;
              const cV = WV(XV, SV.segmentId, jV),
                bV = null === (pV = VV.joined) || void 0 === pV ? void 0 : pV.get(SV.segmentId),
                kV = null !== gV && void 0 !== bV ? {
                  sequence: gV,
                  ...bV.meta
                } : null !== gV && null !== cV ? {
                  sequence: gV,
                  ...cV.meta,
                  startMs: Math.round(cV.meta.startMs),
                  endMs: Math.round(cV.meta.endMs),
                  parts: cV.partsLanded
                } : null,
                LV = null !== (fV = null !== (IV = null === bV || void 0 === bV ? void 0 : bV.completeUntilUs) && void 0 !== IV ? IV : null === cV || void 0 === cV ? void 0 : cV.completeUntilUs) && void 0 !== fV ? fV : null,
                TV = function(VV) {
                  const XV = [...VV].sort(((VV, XV) => VV.index - XV.index)),
                    PV = [];
                  for (const tV of XV) {
                    if (0 === PV.length ? !tV.key : tV.index !== PV[0].index + PV.length) break;
                    PV.push(tV)
                  }
                  return PV
                }(null === LV ? ZV : ZV.filter((VV => VV.timestampUs >= LV))),
                wV = 0 === TV.length ? null : {
                  sequence: PV++,
                  header: {
                    ...SV,
                    firstTimestampUs: TV[0].timestampUs
                  },
                  chunks: TV
                };
              return {
                segmentId: SV.segmentId,
                landed: kV,
                tail: wV
              }
            })),
            nextSequence: PV
          }
        }(pV, XV),
        jV = function(VV, XV) {
          var PV;
          let tV = VV.dom.reduce(((VV, XV) => {
            let {
              sequence: PV
            } = XV;
            return Math.max(VV, PV + 1)
          }), null !== (PV = XV.nextDomSequence) && void 0 !== PV ? PV : 0);
          const pV = [...VV.domTails].sort(((VV, XV) => VV.chunkIndex - XV.chunkIndex || VV.fromChar - XV.fromChar)),
            fV = [];
          for (const IV of pV) {
            const VV = fV[fV.length - 1],
              XV = (null === VV || void 0 === VV ? void 0 : VV.chunkIndex) === IV.chunkIndex;
            IV.fromChar === (XV ? VV.text.length : 0) && (XV ? (VV.text += IV.text, VV.last = IV) : fV.push({
              chunkIndex: IV.chunkIndex,
              sequence: tV++,
              text: IV.text,
              last: IV
            }))
          }
          return {
            tails: fV,
            nextSequence: tV
          }
        }(pV, XV),
        ZV = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: []
        };
      let cV = !1;
      const bV = async pV => {
        if (SV()) {
          const SV = await wV(VV, XV, IV);
          if ("retryLater" === pV && "uploaded" === SV) try {
            var fV;
            const PV = jV.tails.find((VV => {
                let {
                  chunkIndex: XV
                } = VV;
                return !ZV.domTailChunks.includes(XV)
              })),
              tV = null !== (fV = null === PV || void 0 === PV ? void 0 : PV.sequence) && void 0 !== fV ? fV : jV.nextSequence;
            await VV.store.forgetSent({
              ...XV,
              nextVideoSequence: gV.nextSequence,
              nextDomSequence: tV
            }, ZV)
          } catch (nV) {
            console.warn(`Session replay couldn't drop what it sent of ${XV.recordingId} from its journal.`, nV)
          }
          if ("refused" === SV && tV.size > 0) return {
            ...PV,
            outcome: "refused"
          }
        }
        return {
          ...PV,
          outcome: pV
        }
      };
      for (const {
          segmentId: wV,
          landed: eV,
          tail: sV
        }
        of gV.segments)
        if (!tV.has(wV)) {
          if (null !== eV && IV.videoSegments.push(eV), null !== sV) {
            const tV = await TV(VV, XV, {
              kind: "video",
              sequence: sV.sequence,
              contentType: "video/mp4",
              bytes: () => VV.mux(sV.header, sV.chunks)
            });
            if ("retryLater" === tV) return await bV(tV);
            "refused" === tV ? cV = !0 : (IV.videoSegments.push({
              sequence: sV.sequence,
              ...KV(sV.header, sV.chunks)
            }), PV.videoSegments++)
          }
          ZV.videoSegmentIds.push(wV)
        } const kV = [...pV.telemetry].sort(((VV, XV) => VV.sequence - XV.sequence));
      for (const wV of kV) {
        const tV = wV.landed ? "uploaded" : await TV(VV, XV, {
          kind: "telemetry",
          sequence: wV.sequence,
          contentType: "application/octet-stream",
          bytes: async () => wV.bytes
        });
        if ("retryLater" === tV) return await bV(tV);
        ZV.telemetrySequences.push(wV.sequence), "refused" !== tV ? (IV.telemetrySegments.push({
          sequence: wV.sequence,
          startMs: Math.round(wV.startMs),
          endMs: Math.round(wV.endMs)
        }), PV.telemetrySegments++) : cV = !0
      }
      const LV = [...pV.dom].sort(((VV, XV) => VV.sequence - XV.sequence));
      for (const {
          sequence: wV,
          chunk: eV,
          bytes: sV
        }
        of LV) {
        const tV = null === sV ? "uploaded" : await TV(VV, XV, {
          kind: "dom",
          sequence: wV,
          contentType: "application/octet-stream",
          bytes: async () => sV
        });
        if ("retryLater" === tV) return await bV(tV);
        ZV.domSequences.push(wV), fV.push({
          sequence: wV,
          ...eV
        }), "uploaded" === tV && PV.domSegments++
      }
      for (const {
          chunkIndex: wV,
          sequence: eV,
          text: sV,
          last: YV
        }
        of jV.tails) {
        let tV;
        const pV = await TV(VV, XV, {
          kind: "dom",
          sequence: eV,
          contentType: "application/octet-stream",
          bytes: async () => (tV = await VV.packDom(sV), tV.bytes.buffer)
        });
        if ("retryLater" === pV) return await bV(pV);
        if (ZV.domTailChunks.push(wV), "refused" === pV) {
          cV = !0;
          continue
        }
        const {
          bytes: IV,
          inflatedBytes: SV
        } = tV, {
          startMs: gV,
          endMs: jV,
          summary: kV
        } = YV;
        fV.push({
          sequence: eV,
          startMs: gV,
          endMs: jV,
          byteLength: IV.byteLength,
          summary: {
            ...kV,
            size: SV
          }
        }), PV.domSegments++
      }
      return tV.size > 0 ? await bV("retryLater") : SV() ? {
        ...PV,
        outcome: await wV(VV, XV, IV)
      } : cV ? {
        ...PV,
        outcome: "refused"
      } : PV
    }
    var iV = PV(42825),
      zV = PV(42834);
    async function uV() {
      const VV = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!bV.c.supported || void 0 === VV) return;
      const XV = new bV.c,
        PV = new iV.c,
        gV = new fV.e,
        jV = await async function(VV) {
          const XV = [];
          for (const tV of await VV.store.listRecordings()) {
            let pV = {
              recordingId: tV.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0
            };
            try {
              await VV.withLock(tV.recordingId, (async () => {
                const XV = (await VV.store.listRecordings()).find((VV => {
                  let {
                    recordingId: XV
                  } = VV;
                  return XV === tV.recordingId
                }));
                if (void 0 !== XV) {
                  try {
                    pV = await aV(VV, XV)
                  } catch (PV) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${tV.recordingId}; forgetting it.`, PV), pV = {
                      ...pV,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== pV.outcome && await VV.store.deleteRecording(tV.recordingId)
                } else pV = {
                  ...pV,
                  outcome: "nothing"
                }
              }))
            } catch (PV) {
              console.warn(`Session replay couldn't forget ${tV.recordingId}'s journal.`, PV)
            }
            XV.push(pV)
          }
          return XV
        }({
          store: XV,
          transportFor: VV => {
            var XV;
            return new zV.g((null !== (XV = VV.endpoints) && void 0 !== XV ? XV : (0, SV.b)()).segmentUploadUrl, {
              relay: PV.for(VV)
            })
          },
          postManifest: (VV, XV) => {
            var PV;
            return (0, cV.d)((null !== (PV = VV.endpoints) && void 0 !== PV ? PV : (0, SV.b)()).manifestUrl, XV)
          },
          withLock: async (XV, PV) => {
            await VV.request((0, kV.w)(XV), {
              ifAvailable: !0
            }, (async VV => {
              null !== VV && await PV()
            }))
          },
          mux: rV,
          packDom: VV => gV.pack(VV).catch((() => (0, IV.c)(VV))),
          releaseJoined: ZV,
          nowMs: Date.now,
          lateUploadUntilMs: VV => {
            var XV;
            return null !== (XV = VV.lateUploadUntilMs) && void 0 !== XV ? XV : VV.expiresAtMs + tV.f
          },
          mayStartUpload: () => !0
        }).finally((() => {
          gV.close()
        }));
      for (const tV of jV) "live" !== tV.outcome && console.info(`Session replay: ${tV.outcome} what an earlier page load left of ${tV.recordingId} (${tV.videoSegments} video, ${tV.telemetrySegments} telemetry, ${tV.domSegments} page recording).`);
      0 === (await XV.listRecordings()).length && pV.l.removeItem(kV.n)
    }
  },
  42957: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);