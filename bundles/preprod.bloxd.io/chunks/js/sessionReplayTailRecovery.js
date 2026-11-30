export const id = 66;
export const ids = [66];
export const modules = {
  42062: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      recoverReplayTails: () => IC
    });
    var oC = lC(41980),
      aC = lC(46),
      PC = lC(41974),
      AC = lC(41957),
      KC = lC(41976),
      LC = lC(1331);
    const vC = 35e3;
    async function bC(CC, DC, lC) {
      const oC = {
          token: CC.token,
          sequence: DC
        },
        aC = (0, LC.u)(vC),
        PC = void 0 === lC ? aC : (0, LC.m)([lC, aC]);
      let AC = !1;
      try {
        const DC = await fetch(CC.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(oC),
          signal: PC
        });
        if (503 === DC.status) {
          const {
            reason: CC
          } = await DC.json();
          AC = "release_retrying" === CC || "shutting_down" === CC
        }
        if (!DC.ok) throw new Error(`HTTP ${DC.status}`);
        const lC = await DC.json();
        return "stored" === lC.outcome ? lC.stored : null
      } catch (KC) {
        if (PC.aborted || AC) throw KC;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${DC}; uploading it from the journal.`, KC), null
      }
    }
    var cC = lC(42003),
      hC = lC(42025),
      kC = lC(5759),
      QC = lC(42007);
    async function rC(CC, DC, lC) {
      if (!CC.mayStartUpload()) return "retryLater";
      const {
        kind: oC,
        sequence: aC,
        contentType: PC
      } = lC;
      let AC;
      try {
        AC = await lC.bytes()
      } catch (KC) {
        return console.warn(`Session replay couldn't mux late ${oC} segment ${aC}; skipping it.`, KC), "refused"
      }
      try {
        const lC = CC.transportFor(DC),
          KC = await lC.requestPutUrl({
            uploadToken: DC.uploadToken,
            kind: oC,
            sequence: aC,
            contentType: PC,
            byteLength: AC.byteLength,
            late: !0
          });
        return "rejected" in KC ? (console.warn(`Session replay late ${oC} segment ${aC} refused: ${KC.reason}`), KC.retryable ? "retryLater" : "refused") : (await lC.put(KC.uploadUrl, AC, PC, KC.ifNoneMatch), "uploaded")
      } catch (KC) {
        return console.warn(`Session replay late ${oC} segment ${aC} upload failed; trying again later.`, KC), "retryLater"
      }
    }
    async function yC(CC, DC, lC) {
      var oC;
      const aC = CC.nowMs(),
        PC = (null !== (oC = lC.domSegments) && void 0 !== oC ? oC : []).filter((CC => CC.endMs <= aC));
      for (const AC of [...lC.videoSegments, ...lC.telemetrySegments, ...PC]) lC.endedAtMs = Math.max(lC.endedAtMs, AC.endMs);
      for (const AC of (0, QC.f)({
          uploadToken: DC.uploadToken,
          manifest: lC,
          creatorGrants: [],
          late: !0
        })) {
        const lC = await CC.postManifest(DC, AC);
        if ("uploaded" !== lC) return lC
      }
      return "uploaded"
    }
    var iC = lC(42071),
      XC = lC(42087),
      RC = lC(42140),
      EC = lC(42178),
      xC = lC(42151);
    class nC {
      constructor(CC, DC, lC, oC, aC) {
        this.frameDurationS = lC, this.onFragment = aC, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = DC, this.lastTimestampUs = DC;
        const PC = CC => {
          this.boxes.push(CC)
        };
        this.output = new iC.c({
          format: new XC.i({
            fastStart: "fragmented",
            minimumFragmentDuration: oC,
            onFtyp: PC,
            onMoov: PC,
            onMoof: PC,
            onMdat: CC => {
              PC(CC), this.fragmentDone()
            }
          }),
          target: new RC.g
        }), this.source = new EC.i(CC), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(CC, DC) {
        const lC = new Uint8Array(CC.byteLength);
        CC.copyTo(lC), this.addData(lC, CC.type, CC.timestamp, DC)
      }
      addData(CC, DC, lC, oC) {
        const aC = new xC.d(CC, DC, (lC - this.firstTimestampUs) / 1e6, this.frameDurationS),
          PC = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, lC), this.pending = this.pending.then((() => (this.addingTimestampUs = lC, this.source.add(aC, PC ? {
          decoderConfig: oC
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var CC;
        const DC = wC(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: DC,
          endUs: null !== (CC = this.addingTimestampUs) && void 0 !== CC ? CC : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function wC(CC) {
      const DC = new Uint8Array(CC.reduce(((CC, DC) => CC + DC.byteLength), 0));
      let lC = 0;
      for (const oC of CC) DC.set(oC, lC), lC += oC.byteLength;
      return DC
    }
    lC(41995);

    function uC(CC, DC, lC, oC) {
      const aC = CC / 1e3 + lC;
      return {
        startMs: aC,
        endMs: aC + DC / 1e3 + 1e3 / oC
      }
    }
    const jC = 2,
      SC = 18e5;

    function BC(CC, DC) {
      const lC = DC[DC.length - 1].timestampUs - CC.firstTimestampUs,
        {
          startMs: oC,
          endMs: aC
        } = uC(CC.firstTimestampUs, lC, CC.epochOffsetMs, CC.fps);
      return {
        startMs: Math.round(oC),
        endMs: Math.round(aC),
        width: CC.width,
        height: CC.height,
        codec: CC.codec
      }
    }
    async function sC(CC, DC) {
      const lC = [],
        oC = new nC(CC.containerCodec, CC.firstTimestampUs, 1 / CC.fps, jC, (CC => {
          let {
            bytes: DC
          } = CC;
          lC.push(DC)
        }));
      for (const aC of DC) oC.addData(aC.data, aC.key ? "key" : "delta", aC.timestampUs, CC.decoderConfig);
      return await oC.finish(), wC(lC).buffer
    }

    function ZC(CC, DC, lC) {
      var oC;
      const aC = null === (oC = CC.videoProgress) || void 0 === oC ? void 0 : oC.find((CC => CC.segmentId === DC));
      return void 0 !== aC && (null === lC || aC.partsLanded > lC.partsLanded) ? aC : lC
    }
    const UC = 6e5;
    async function TC(CC, DC) {
      const lC = {
        recordingId: DC.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0
      };
      if (CC.nowMs() > CC.lateUploadUntilMs(DC) - UC) return {
        ...lC,
        outcome: "expired"
      };
      const oC = new Set;
      let aC;
      try {
        aC = await async function(CC, DC, lC, oC) {
          const {
            partJoiner: aC
          } = DC;
          if (void 0 === aC) return lC;
          const PC = CC.nowMs() > DC.manifest.endedAtMs + SC,
            AC = new Map;
          for (const {
              header: LC,
              sequence: vC,
              progress: bC
            }
            of lC.video)
            if (null !== vC && null === ZC(DC, LC.segmentId, bC)) {
              let DC;
              try {
                DC = await CC.releaseJoined(aC, vC)
              } catch (KC) {
                if (!PC) {
                  oC.add(LC.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${vC} in time; uploading it from the journal.`, KC), DC = null
              }
              null !== DC && AC.set(LC.segmentId, DC)
            } return {
            ...lC,
            joined: AC
          }
        }(CC, DC, await CC.store.read(DC), oC)
      } catch (iC) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${DC.recordingId}; trying again later.`, iC), {
          ...lC,
          outcome: "retryLater"
        }
      }
      const PC = [],
        AC = {
          ...DC.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...aC.dom.length + aC.domTails.length > 0 ? {
            domSegments: PC
          } : {}
        },
        KC = () => AC.videoSegments.length + AC.telemetrySegments.length + PC.length > 0,
        LC = function(CC, DC) {
          let lC = CC.video.reduce(((CC, DC) => {
            let {
              sequence: lC
            } = DC;
            return null === lC ? CC : Math.max(CC, lC + 1)
          }), DC.nextVideoSequence);
          return {
            segments: [...CC.video].sort(((CC, DC) => CC.header.segmentId - DC.header.segmentId)).map((oC => {
              var aC, PC, AC;
              let {
                header: KC,
                sequence: LC,
                progress: vC,
                chunks: bC
              } = oC;
              const cC = ZC(DC, KC.segmentId, vC),
                hC = null === (aC = CC.joined) || void 0 === aC ? void 0 : aC.get(KC.segmentId),
                kC = null !== LC && void 0 !== hC ? {
                  sequence: LC,
                  ...hC.meta
                } : null !== LC && null !== cC ? {
                  sequence: LC,
                  ...cC.meta,
                  startMs: Math.round(cC.meta.startMs),
                  endMs: Math.round(cC.meta.endMs),
                  parts: cC.partsLanded
                } : null,
                QC = null !== (PC = null !== (AC = null === hC || void 0 === hC ? void 0 : hC.completeUntilUs) && void 0 !== AC ? AC : null === cC || void 0 === cC ? void 0 : cC.completeUntilUs) && void 0 !== PC ? PC : null,
                rC = function(CC) {
                  const DC = [...CC].sort(((CC, DC) => CC.index - DC.index)),
                    lC = [];
                  for (const oC of DC) {
                    if (0 === lC.length ? !oC.key : oC.index !== lC[0].index + lC.length) break;
                    lC.push(oC)
                  }
                  return lC
                }(null === QC ? bC : bC.filter((CC => CC.timestampUs >= QC))),
                yC = 0 === rC.length ? null : {
                  sequence: lC++,
                  header: {
                    ...KC,
                    firstTimestampUs: rC[0].timestampUs
                  },
                  chunks: rC
                };
              return {
                segmentId: KC.segmentId,
                landed: kC,
                tail: yC
              }
            })),
            nextSequence: lC
          }
        }(aC, DC),
        vC = function(CC, DC) {
          var lC;
          let oC = CC.dom.reduce(((CC, DC) => {
            let {
              sequence: lC
            } = DC;
            return Math.max(CC, lC + 1)
          }), null !== (lC = DC.nextDomSequence) && void 0 !== lC ? lC : 0);
          const aC = [...CC.domTails].sort(((CC, DC) => CC.chunkIndex - DC.chunkIndex || CC.fromChar - DC.fromChar)),
            PC = [];
          for (const AC of aC) {
            const CC = PC[PC.length - 1],
              DC = (null === CC || void 0 === CC ? void 0 : CC.chunkIndex) === AC.chunkIndex;
            AC.fromChar === (DC ? CC.text.length : 0) && (DC ? (CC.text += AC.text, CC.last = AC) : PC.push({
              chunkIndex: AC.chunkIndex,
              sequence: oC++,
              text: AC.text,
              last: AC
            }))
          }
          return {
            tails: PC,
            nextSequence: oC
          }
        }(aC, DC),
        bC = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: []
        };
      let cC = !1;
      const hC = async aC => {
        if (KC()) {
          const KC = await yC(CC, DC, AC);
          if ("retryLater" === aC && "uploaded" === KC) try {
            var PC;
            const lC = vC.tails.find((CC => {
                let {
                  chunkIndex: DC
                } = CC;
                return !bC.domTailChunks.includes(DC)
              })),
              oC = null !== (PC = null === lC || void 0 === lC ? void 0 : lC.sequence) && void 0 !== PC ? PC : vC.nextSequence;
            await CC.store.forgetSent({
              ...DC,
              nextVideoSequence: LC.nextSequence,
              nextDomSequence: oC
            }, bC)
          } catch (iC) {
            console.warn(`Session replay couldn't drop what it sent of ${DC.recordingId} from its journal.`, iC)
          }
          if ("refused" === KC && oC.size > 0) return {
            ...lC,
            outcome: "refused"
          }
        }
        return {
          ...lC,
          outcome: aC
        }
      };
      for (const {
          segmentId: yC,
          landed: XC,
          tail: RC
        }
        of LC.segments)
        if (!oC.has(yC)) {
          if (null !== XC && AC.videoSegments.push(XC), null !== RC) {
            const oC = await rC(CC, DC, {
              kind: "video",
              sequence: RC.sequence,
              contentType: "video/mp4",
              bytes: () => CC.mux(RC.header, RC.chunks)
            });
            if ("retryLater" === oC) return await hC(oC);
            "refused" === oC ? cC = !0 : (AC.videoSegments.push({
              sequence: RC.sequence,
              ...BC(RC.header, RC.chunks)
            }), lC.videoSegments++)
          }
          bC.videoSegmentIds.push(yC)
        } const kC = [...aC.telemetry].sort(((CC, DC) => CC.sequence - DC.sequence));
      for (const yC of kC) {
        const oC = yC.landed ? "uploaded" : await rC(CC, DC, {
          kind: "telemetry",
          sequence: yC.sequence,
          contentType: "application/octet-stream",
          bytes: async () => yC.bytes
        });
        if ("retryLater" === oC) return await hC(oC);
        bC.telemetrySequences.push(yC.sequence), "refused" !== oC ? (AC.telemetrySegments.push({
          sequence: yC.sequence,
          startMs: Math.round(yC.startMs),
          endMs: Math.round(yC.endMs)
        }), lC.telemetrySegments++) : cC = !0
      }
      const QC = [...aC.dom].sort(((CC, DC) => CC.sequence - DC.sequence));
      for (const {
          sequence: yC,
          chunk: XC,
          bytes: RC
        }
        of QC) {
        const oC = null === RC ? "uploaded" : await rC(CC, DC, {
          kind: "dom",
          sequence: yC,
          contentType: "application/octet-stream",
          bytes: async () => RC
        });
        if ("retryLater" === oC) return await hC(oC);
        bC.domSequences.push(yC), PC.push({
          sequence: yC,
          ...XC
        }), "uploaded" === oC && lC.domSegments++
      }
      for (const {
          chunkIndex: yC,
          sequence: XC,
          text: RC,
          last: EC
        }
        of vC.tails) {
        let oC;
        const aC = await rC(CC, DC, {
          kind: "dom",
          sequence: XC,
          contentType: "application/octet-stream",
          bytes: async () => (oC = await CC.packDom(RC), oC.bytes.buffer)
        });
        if ("retryLater" === aC) return await hC(aC);
        if (bC.domTailChunks.push(yC), "refused" === aC) {
          cC = !0;
          continue
        }
        const {
          bytes: AC,
          inflatedBytes: KC
        } = oC, {
          startMs: LC,
          endMs: vC,
          summary: kC
        } = EC;
        PC.push({
          sequence: XC,
          startMs: LC,
          endMs: vC,
          byteLength: AC.byteLength,
          summary: {
            ...kC,
            size: KC
          }
        }), lC.domSegments++
      }
      return oC.size > 0 ? await hC("retryLater") : KC() ? {
        ...lC,
        outcome: await yC(CC, DC, AC)
      } : cC ? {
        ...lC,
        outcome: "refused"
      } : lC
    }
    var dC = lC(41991),
      MC = lC(42013);
    async function IC() {
      const CC = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!hC.b.supported || void 0 === CC) return;
      const DC = new hC.b,
        lC = new dC.b,
        LC = new PC.d,
        vC = await async function(CC) {
          const DC = [];
          for (const oC of await CC.store.listRecordings()) {
            let aC = {
              recordingId: oC.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0
            };
            try {
              await CC.withLock(oC.recordingId, (async () => {
                const DC = (await CC.store.listRecordings()).find((CC => {
                  let {
                    recordingId: DC
                  } = CC;
                  return DC === oC.recordingId
                }));
                if (void 0 !== DC) {
                  try {
                    aC = await TC(CC, DC)
                  } catch (lC) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${oC.recordingId}; forgetting it.`, lC), aC = {
                      ...aC,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== aC.outcome && await CC.store.deleteRecording(oC.recordingId)
                } else aC = {
                  ...aC,
                  outcome: "nothing"
                }
              }))
            } catch (lC) {
              console.warn(`Session replay couldn't forget ${oC.recordingId}'s journal.`, lC)
            }
            DC.push(aC)
          }
          return DC
        }({
          store: DC,
          transportFor: CC => {
            var DC;
            return new MC.e((null !== (DC = CC.endpoints) && void 0 !== DC ? DC : (0, KC.b)()).segmentUploadUrl, {
              relay: lC.for(CC)
            })
          },
          postManifest: (CC, DC) => {
            var lC;
            return (0, cC.d)((null !== (lC = CC.endpoints) && void 0 !== lC ? lC : (0, KC.b)()).manifestUrl, DC)
          },
          withLock: async (DC, lC) => {
            await CC.request((0, kC.s)(DC), {
              ifAvailable: !0
            }, (async CC => {
              null !== CC && await lC()
            }))
          },
          mux: sC,
          packDom: CC => LC.pack(CC).catch((() => (0, AC.c)(CC))),
          releaseJoined: bC,
          nowMs: Date.now,
          lateUploadUntilMs: CC => {
            var DC;
            return null !== (DC = CC.lateUploadUntilMs) && void 0 !== DC ? DC : CC.expiresAtMs + oC.b
          },
          mayStartUpload: () => !0
        }).finally((() => {
          LC.close()
        }));
      for (const oC of vC) "live" !== oC.outcome && console.info(`Session replay: ${oC.outcome} what an earlier page load left of ${oC.recordingId} (${oC.videoSegments} video, ${oC.telemetrySegments} telemetry, ${oC.domSegments} page recording).`);
      0 === (await DC.listRecordings()).length && aC.i.removeItem(kC.m)
    }
  },
  42146: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);