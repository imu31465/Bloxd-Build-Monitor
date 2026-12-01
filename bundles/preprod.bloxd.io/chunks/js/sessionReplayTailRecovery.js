export const id = 68;
export const ids = [68];
export const modules = {
  42351: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      recoverReplayTails: () => aF
    });
    var HF = pF(42280),
      oF = pF(29),
      vF = pF(42262),
      WF = pF(42238),
      tF = pF(42273),
      KF = pF(1335);
    const zF = 35e3;
    async function CF(FF, jF, pF) {
      const HF = {
          token: FF.token,
          sequence: jF
        },
        oF = (0, KF.y)(zF),
        vF = void 0 === pF ? oF : (0, KF.q)([pF, oF]);
      let WF = !1;
      try {
        const jF = await fetch(FF.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(HF),
          signal: vF
        });
        if (503 === jF.status) {
          const {
            reason: FF
          } = await jF.json();
          WF = "release_retrying" === FF || "shutting_down" === FF
        }
        if (!jF.ok) throw new Error(`HTTP ${jF.status}`);
        const pF = await jF.json();
        return "stored" === pF.outcome ? pF.stored : null
      } catch (tF) {
        if (vF.aborted || WF) throw tF;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${jF}; uploading it from the journal.`, tF), null
      }
    }
    var qF = pF(42295),
      gF = pF(42330),
      iF = pF(5883),
      lF = pF(42304);
    async function sF(FF, jF, pF) {
      if (!FF.mayStartUpload()) return "retryLater";
      const {
        kind: HF,
        sequence: oF,
        contentType: vF
      } = pF;
      let WF;
      try {
        WF = await pF.bytes()
      } catch (tF) {
        return console.warn(`Session replay couldn't mux late ${HF} segment ${oF}; skipping it.`, tF), "refused"
      }
      try {
        const pF = FF.transportFor(jF),
          tF = await pF.requestPutUrl({
            uploadToken: jF.uploadToken,
            kind: HF,
            sequence: oF,
            contentType: vF,
            byteLength: WF.byteLength,
            late: !0
          });
        return "rejected" in tF ? (console.warn(`Session replay late ${HF} segment ${oF} refused: ${tF.reason}`), tF.retryable ? "retryLater" : "refused") : (await pF.put(tF.uploadUrl, WF, vF, tF.ifNoneMatch), "uploaded")
      } catch (tF) {
        return console.warn(`Session replay late ${HF} segment ${oF} upload failed; trying again later.`, tF), "retryLater"
      }
    }
    async function ZF(FF, jF, pF) {
      var HF;
      const oF = FF.nowMs(),
        vF = (null !== (HF = pF.domSegments) && void 0 !== HF ? HF : []).filter((FF => FF.endMs <= oF));
      for (const WF of [...pF.videoSegments, ...pF.telemetrySegments, ...vF]) pF.endedAtMs = Math.max(pF.endedAtMs, WF.endMs);
      for (const WF of (0, lF.f)({
          uploadToken: jF.uploadToken,
          manifest: pF,
          creatorGrants: [],
          late: !0
        })) {
        const pF = await FF.postManifest(jF, WF);
        if ("uploaded" !== pF) return pF
      }
      return "uploaded"
    }
    var yF = pF(42356),
      JF = pF(42368),
      RF = pF(42414),
      DF = pF(42444),
      hF = pF(42428);
    class bF {
      constructor(FF, jF, pF, HF, oF) {
        this.frameDurationS = pF, this.onFragment = oF, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = jF, this.lastTimestampUs = jF;
        const vF = FF => {
          this.boxes.push(FF)
        };
        this.output = new yF.e({
          format: new JF.i({
            fastStart: "fragmented",
            minimumFragmentDuration: HF,
            onFtyp: vF,
            onMoov: vF,
            onMoof: vF,
            onMdat: FF => {
              vF(FF), this.fragmentDone()
            }
          }),
          target: new RF.d
        }), this.source = new DF.j(FF), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(FF, jF) {
        const pF = new Uint8Array(FF.byteLength);
        FF.copyTo(pF), this.addData(pF, FF.type, FF.timestamp, jF)
      }
      addData(FF, jF, pF, HF) {
        const oF = new hF.e(FF, jF, (pF - this.firstTimestampUs) / 1e6, this.frameDurationS),
          vF = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, pF), this.pending = this.pending.then((() => (this.addingTimestampUs = pF, this.source.add(oF, vF ? {
          decoderConfig: HF
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var FF;
        const jF = OF(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: jF,
          endUs: null !== (FF = this.addingTimestampUs) && void 0 !== FF ? FF : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function OF(FF) {
      const jF = new Uint8Array(FF.reduce(((FF, jF) => FF + jF.byteLength), 0));
      let pF = 0;
      for (const HF of FF) jF.set(HF, pF), pF += HF.byteLength;
      return jF
    }
    pF(42271);

    function YF(FF, jF, pF, HF) {
      const oF = FF / 1e3 + pF;
      return {
        startMs: oF,
        endMs: oF + jF / 1e3 + 1e3 / HF
      }
    }
    const XF = 2,
      QF = 18e5;

    function mF(FF, jF) {
      const pF = jF[jF.length - 1].timestampUs - FF.firstTimestampUs,
        {
          startMs: HF,
          endMs: oF
        } = YF(FF.firstTimestampUs, pF, FF.epochOffsetMs, FF.fps);
      return {
        startMs: Math.round(HF),
        endMs: Math.round(oF),
        width: FF.width,
        height: FF.height,
        codec: FF.codec
      }
    }
    async function IF(FF, jF) {
      const pF = [],
        HF = new bF(FF.containerCodec, FF.firstTimestampUs, 1 / FF.fps, XF, (FF => {
          let {
            bytes: jF
          } = FF;
          pF.push(jF)
        }));
      for (const oF of jF) HF.addData(oF.data, oF.key ? "key" : "delta", oF.timestampUs, FF.decoderConfig);
      return await HF.finish(), OF(pF).buffer
    }

    function MF(FF, jF, pF) {
      var HF;
      const oF = null === (HF = FF.videoProgress) || void 0 === HF ? void 0 : HF.find((FF => FF.segmentId === jF));
      return void 0 !== oF && (null === pF || oF.partsLanded > pF.partsLanded) ? oF : pF
    }
    const TF = 6e5;
    async function LF(FF, jF) {
      const pF = {
        recordingId: jF.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0
      };
      if (FF.nowMs() > FF.lateUploadUntilMs(jF) - TF) return {
        ...pF,
        outcome: "expired"
      };
      const HF = new Set;
      let oF;
      try {
        oF = await async function(FF, jF, pF, HF) {
          const {
            partJoiner: oF
          } = jF;
          if (void 0 === oF) return pF;
          const vF = FF.nowMs() > jF.manifest.endedAtMs + QF,
            WF = new Map;
          for (const {
              header: KF,
              sequence: zF,
              progress: CF
            }
            of pF.video)
            if (null !== zF && null === MF(jF, KF.segmentId, CF)) {
              let jF;
              try {
                jF = await FF.releaseJoined(oF, zF)
              } catch (tF) {
                if (!vF) {
                  HF.add(KF.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${zF} in time; uploading it from the journal.`, tF), jF = null
              }
              null !== jF && WF.set(KF.segmentId, jF)
            } return {
            ...pF,
            joined: WF
          }
        }(FF, jF, await FF.store.read(jF), HF)
      } catch (yF) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${jF.recordingId}; trying again later.`, yF), {
          ...pF,
          outcome: "retryLater"
        }
      }
      const vF = [],
        WF = {
          ...jF.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...oF.dom.length + oF.domTails.length > 0 ? {
            domSegments: vF
          } : {}
        },
        tF = () => WF.videoSegments.length + WF.telemetrySegments.length + vF.length > 0,
        KF = function(FF, jF) {
          let pF = FF.video.reduce(((FF, jF) => {
            let {
              sequence: pF
            } = jF;
            return null === pF ? FF : Math.max(FF, pF + 1)
          }), jF.nextVideoSequence);
          return {
            segments: [...FF.video].sort(((FF, jF) => FF.header.segmentId - jF.header.segmentId)).map((HF => {
              var oF, vF, WF;
              let {
                header: tF,
                sequence: KF,
                progress: zF,
                chunks: CF
              } = HF;
              const qF = MF(jF, tF.segmentId, zF),
                gF = null === (oF = FF.joined) || void 0 === oF ? void 0 : oF.get(tF.segmentId),
                iF = null !== KF && void 0 !== gF ? {
                  sequence: KF,
                  ...gF.meta
                } : null !== KF && null !== qF ? {
                  sequence: KF,
                  ...qF.meta,
                  startMs: Math.round(qF.meta.startMs),
                  endMs: Math.round(qF.meta.endMs),
                  parts: qF.partsLanded
                } : null,
                lF = null !== (vF = null !== (WF = null === gF || void 0 === gF ? void 0 : gF.completeUntilUs) && void 0 !== WF ? WF : null === qF || void 0 === qF ? void 0 : qF.completeUntilUs) && void 0 !== vF ? vF : null,
                sF = function(FF) {
                  const jF = [...FF].sort(((FF, jF) => FF.index - jF.index)),
                    pF = [];
                  for (const HF of jF) {
                    if (0 === pF.length ? !HF.key : HF.index !== pF[0].index + pF.length) break;
                    pF.push(HF)
                  }
                  return pF
                }(null === lF ? CF : CF.filter((FF => FF.timestampUs >= lF))),
                ZF = 0 === sF.length ? null : {
                  sequence: pF++,
                  header: {
                    ...tF,
                    firstTimestampUs: sF[0].timestampUs
                  },
                  chunks: sF
                };
              return {
                segmentId: tF.segmentId,
                landed: iF,
                tail: ZF
              }
            })),
            nextSequence: pF
          }
        }(oF, jF),
        zF = function(FF, jF) {
          var pF;
          let HF = FF.dom.reduce(((FF, jF) => {
            let {
              sequence: pF
            } = jF;
            return Math.max(FF, pF + 1)
          }), null !== (pF = jF.nextDomSequence) && void 0 !== pF ? pF : 0);
          const oF = [...FF.domTails].sort(((FF, jF) => FF.chunkIndex - jF.chunkIndex || FF.fromChar - jF.fromChar)),
            vF = [];
          for (const WF of oF) {
            const FF = vF[vF.length - 1],
              jF = (null === FF || void 0 === FF ? void 0 : FF.chunkIndex) === WF.chunkIndex;
            WF.fromChar === (jF ? FF.text.length : 0) && (jF ? (FF.text += WF.text, FF.last = WF) : vF.push({
              chunkIndex: WF.chunkIndex,
              sequence: HF++,
              text: WF.text,
              last: WF
            }))
          }
          return {
            tails: vF,
            nextSequence: HF
          }
        }(oF, jF),
        CF = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: []
        };
      let qF = !1;
      const gF = async oF => {
        if (tF()) {
          const tF = await ZF(FF, jF, WF);
          if ("retryLater" === oF && "uploaded" === tF) try {
            var vF;
            const pF = zF.tails.find((FF => {
                let {
                  chunkIndex: jF
                } = FF;
                return !CF.domTailChunks.includes(jF)
              })),
              HF = null !== (vF = null === pF || void 0 === pF ? void 0 : pF.sequence) && void 0 !== vF ? vF : zF.nextSequence;
            await FF.store.forgetSent({
              ...jF,
              nextVideoSequence: KF.nextSequence,
              nextDomSequence: HF
            }, CF)
          } catch (yF) {
            console.warn(`Session replay couldn't drop what it sent of ${jF.recordingId} from its journal.`, yF)
          }
          if ("refused" === tF && HF.size > 0) return {
            ...pF,
            outcome: "refused"
          }
        }
        return {
          ...pF,
          outcome: oF
        }
      };
      for (const {
          segmentId: ZF,
          landed: JF,
          tail: RF
        }
        of KF.segments)
        if (!HF.has(ZF)) {
          if (null !== JF && WF.videoSegments.push(JF), null !== RF) {
            const HF = await sF(FF, jF, {
              kind: "video",
              sequence: RF.sequence,
              contentType: "video/mp4",
              bytes: () => FF.mux(RF.header, RF.chunks)
            });
            if ("retryLater" === HF) return await gF(HF);
            "refused" === HF ? qF = !0 : (WF.videoSegments.push({
              sequence: RF.sequence,
              ...mF(RF.header, RF.chunks)
            }), pF.videoSegments++)
          }
          CF.videoSegmentIds.push(ZF)
        } const iF = [...oF.telemetry].sort(((FF, jF) => FF.sequence - jF.sequence));
      for (const ZF of iF) {
        const HF = ZF.landed ? "uploaded" : await sF(FF, jF, {
          kind: "telemetry",
          sequence: ZF.sequence,
          contentType: "application/octet-stream",
          bytes: async () => ZF.bytes
        });
        if ("retryLater" === HF) return await gF(HF);
        CF.telemetrySequences.push(ZF.sequence), "refused" !== HF ? (WF.telemetrySegments.push({
          sequence: ZF.sequence,
          startMs: Math.round(ZF.startMs),
          endMs: Math.round(ZF.endMs)
        }), pF.telemetrySegments++) : qF = !0
      }
      const lF = [...oF.dom].sort(((FF, jF) => FF.sequence - jF.sequence));
      for (const {
          sequence: ZF,
          chunk: JF,
          bytes: RF
        }
        of lF) {
        const HF = null === RF ? "uploaded" : await sF(FF, jF, {
          kind: "dom",
          sequence: ZF,
          contentType: "application/octet-stream",
          bytes: async () => RF
        });
        if ("retryLater" === HF) return await gF(HF);
        CF.domSequences.push(ZF), vF.push({
          sequence: ZF,
          ...JF
        }), "uploaded" === HF && pF.domSegments++
      }
      for (const {
          chunkIndex: ZF,
          sequence: JF,
          text: RF,
          last: DF
        }
        of zF.tails) {
        let HF;
        const oF = await sF(FF, jF, {
          kind: "dom",
          sequence: JF,
          contentType: "application/octet-stream",
          bytes: async () => (HF = await FF.packDom(RF), HF.bytes.buffer)
        });
        if ("retryLater" === oF) return await gF(oF);
        if (CF.domTailChunks.push(ZF), "refused" === oF) {
          qF = !0;
          continue
        }
        const {
          bytes: WF,
          inflatedBytes: tF
        } = HF, {
          startMs: KF,
          endMs: zF,
          summary: iF
        } = DF;
        vF.push({
          sequence: JF,
          startMs: KF,
          endMs: zF,
          byteLength: WF.byteLength,
          summary: {
            ...iF,
            size: tF
          }
        }), pF.domSegments++
      }
      return HF.size > 0 ? await gF("retryLater") : tF() ? {
        ...pF,
        outcome: await ZF(FF, jF, WF)
      } : qF ? {
        ...pF,
        outcome: "refused"
      } : pF
    }
    var xF = pF(42308),
      fF = pF(42314);
    async function aF() {
      const FF = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!gF.c.supported || void 0 === FF) return;
      const jF = new gF.c,
        pF = new xF.e,
        KF = new vF.c,
        zF = await async function(FF) {
          const jF = [];
          for (const HF of await FF.store.listRecordings()) {
            let oF = {
              recordingId: HF.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0
            };
            try {
              await FF.withLock(HF.recordingId, (async () => {
                const jF = (await FF.store.listRecordings()).find((FF => {
                  let {
                    recordingId: jF
                  } = FF;
                  return jF === HF.recordingId
                }));
                if (void 0 !== jF) {
                  try {
                    oF = await LF(FF, jF)
                  } catch (pF) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${HF.recordingId}; forgetting it.`, pF), oF = {
                      ...oF,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== oF.outcome && await FF.store.deleteRecording(HF.recordingId)
                } else oF = {
                  ...oF,
                  outcome: "nothing"
                }
              }))
            } catch (pF) {
              console.warn(`Session replay couldn't forget ${HF.recordingId}'s journal.`, pF)
            }
            jF.push(oF)
          }
          return jF
        }({
          store: jF,
          transportFor: FF => {
            var jF;
            return new fF.i((null !== (jF = FF.endpoints) && void 0 !== jF ? jF : (0, tF.b)()).segmentUploadUrl, {
              relay: pF.for(FF)
            })
          },
          postManifest: (FF, jF) => {
            var pF;
            return (0, qF.e)((null !== (pF = FF.endpoints) && void 0 !== pF ? pF : (0, tF.b)()).manifestUrl, jF)
          },
          withLock: async (jF, pF) => {
            await FF.request((0, iF.u)(jF), {
              ifAvailable: !0
            }, (async FF => {
              null !== FF && await pF()
            }))
          },
          mux: IF,
          packDom: FF => KF.pack(FF).catch((() => (0, WF.c)(FF))),
          releaseJoined: CF,
          nowMs: Date.now,
          lateUploadUntilMs: FF => {
            var jF;
            return null !== (jF = FF.lateUploadUntilMs) && void 0 !== jF ? jF : FF.expiresAtMs + HF.e
          },
          mayStartUpload: () => !0
        }).finally((() => {
          KF.close()
        }));
      for (const HF of zF) "live" !== HF.outcome && console.info(`Session replay: ${HF.outcome} what an earlier page load left of ${HF.recordingId} (${HF.videoSegments} video, ${HF.telemetrySegments} telemetry, ${HF.domSegments} page recording).`);
      0 === (await jF.listRecordings()).length && oF.j.removeItem(iF.n)
    }
  },
  42422: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);