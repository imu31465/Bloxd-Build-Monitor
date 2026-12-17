export const id = 77;
export const ids = [77];
export const modules = {
  42603: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      recoverReplayTails: () => lO
    });
    var TO = MO(42501),
      SO = MO(27),
      HO = MO(42483),
      IO = MO(42465),
      uO = MO(42493),
      kO = MO(1520);
    const aO = 35e3;
    async function QO(OO, DO, MO) {
      const TO = {
          token: OO.token,
          sequence: DO
        },
        SO = (0, kO.A)(aO),
        HO = void 0 === MO ? SO : (0, kO.n)([MO, SO]);
      let IO = !1;
      try {
        const DO = await fetch(OO.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(TO),
          signal: HO
        });
        if (503 === DO.status) {
          const {
            reason: OO
          } = await DO.json();
          IO = "release_retrying" === OO || "shutting_down" === OO
        }
        if (!DO.ok) throw new Error(`HTTP ${DO.status}`);
        const MO = await DO.json();
        return "stored" === MO.outcome ? MO.stored : null
      } catch (uO) {
        if (HO.aborted || IO) throw uO;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${DO}; uploading it from the journal.`, uO), null
      }
    }
    var LO = MO(42514),
      gO = MO(42559),
      zO = MO(7270),
      EO = MO(42598);
    var PO = MO(42519);
    async function xO(OO, DO, MO) {
      if (!OO.mayStartUpload()) return "retryLater";
      const {
        kind: TO,
        sequence: SO,
        contentType: HO
      } = MO;
      let IO;
      try {
        IO = await MO.bytes()
      } catch (uO) {
        return console.warn(`Session replay couldn't mux late ${TO} segment ${SO}; skipping it.`, uO), "refused"
      }
      try {
        const MO = OO.transportFor(DO),
          uO = await MO.requestPutUrl({
            uploadToken: DO.uploadToken,
            kind: TO,
            sequence: SO,
            contentType: HO,
            byteLength: IO.byteLength,
            late: !0
          });
        return "rejected" in uO ? (console.warn(`Session replay late ${TO} segment ${SO} refused: ${uO.reason}`), uO.retryable ? "retryLater" : "refused") : (await MO.put(uO.uploadUrl, IO, HO, uO.ifNoneMatch), "uploaded")
      } catch (uO) {
        return console.warn(`Session replay late ${TO} segment ${SO} upload failed; trying again later.`, uO), "retryLater"
      }
    }
    async function XO(OO, DO, MO) {
      var TO;
      const SO = OO.nowMs(),
        HO = (null !== (TO = MO.domSegments) && void 0 !== TO ? TO : []).filter((OO => OO.endMs <= SO));
      for (const IO of [...MO.videoSegments, ...MO.telemetrySegments, ...HO]) MO.endedAtMs = Math.max(MO.endedAtMs, IO.endMs);
      for (const IO of (0, PO.e)({
          uploadToken: DO.uploadToken,
          manifest: MO,
          creatorGrants: [],
          late: !0
        })) {
        const MO = await OO.postManifest(DO, IO);
        if ("uploaded" !== MO) return MO
      }
      return "uploaded"
    }
    var pO = MO(42608),
      wO = MO(42629),
      CO = MO(42684),
      ZO = MO(42705),
      KO = MO(42692);
    class UO {
      constructor(OO, DO, MO, TO, SO) {
        this.frameDurationS = MO, this.onFragment = SO, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = DO, this.lastTimestampUs = DO;
        const HO = OO => {
          this.boxes.push(OO)
        };
        this.output = new pO.c({
          format: new wO.i({
            fastStart: "fragmented",
            minimumFragmentDuration: TO,
            onFtyp: HO,
            onMoov: HO,
            onMoof: HO,
            onMdat: OO => {
              HO(OO), this.fragmentDone()
            }
          }),
          target: new CO.f
        }), this.source = new ZO.j(OO), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(OO, DO) {
        const MO = new Uint8Array(OO.byteLength);
        OO.copyTo(MO), this.addData(MO, OO.type, OO.timestamp, DO)
      }
      addData(OO, DO, MO, TO) {
        const SO = new KO.c(OO, DO, (MO - this.firstTimestampUs) / 1e6, this.frameDurationS),
          HO = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, MO), this.pending = this.pending.then((() => (this.addingTimestampUs = MO, this.source.add(SO, HO ? {
          decoderConfig: TO
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var OO;
        const DO = sO(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: DO,
          endUs: null !== (OO = this.addingTimestampUs) && void 0 !== OO ? OO : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function sO(OO) {
      const DO = new Uint8Array(OO.reduce(((OO, DO) => OO + DO.byteLength), 0));
      let MO = 0;
      for (const TO of OO) DO.set(TO, MO), MO += TO.byteLength;
      return DO
    }
    MO(42485);

    function AO(OO, DO, MO, TO) {
      const SO = OO / 1e3 + MO;
      return {
        startMs: SO,
        endMs: SO + DO / 1e3 + 1e3 / TO
      }
    }
    const RO = 2,
      jO = 18e5;

    function eO(OO, DO) {
      const MO = DO[DO.length - 1].timestampUs - OO.firstTimestampUs,
        {
          startMs: TO,
          endMs: SO
        } = AO(OO.firstTimestampUs, MO, OO.epochOffsetMs, OO.fps);
      return {
        startMs: Math.round(TO),
        endMs: Math.round(SO),
        width: OO.width,
        height: OO.height,
        codec: OO.codec
      }
    }
    async function yO(OO, DO) {
      const MO = [],
        TO = new UO(OO.containerCodec, OO.firstTimestampUs, 1 / OO.fps, RO, (OO => {
          let {
            bytes: DO
          } = OO;
          MO.push(DO)
        }));
      for (const SO of DO) TO.addData(SO.data, SO.key ? "key" : "delta", SO.timestampUs, OO.decoderConfig);
      return await TO.finish(), sO(MO).buffer
    }

    function iO(OO, DO, MO) {
      var TO;
      const SO = null === (TO = OO.videoProgress) || void 0 === TO ? void 0 : TO.find((OO => OO.segmentId === DO));
      return void 0 !== SO && (null === MO || SO.partsLanded > MO.partsLanded) ? SO : MO
    }
    const YO = 6e5;
    async function WO(OO, DO) {
      const MO = {
        recordingId: DO.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (OO.nowMs() > OO.lateUploadUntilMs(DO) - YO) return {
        ...MO,
        outcome: "expired"
      };
      const TO = new Set;
      let SO;
      try {
        SO = await async function(OO, DO, MO, TO) {
          const {
            partJoiner: SO
          } = DO;
          if (void 0 === SO) return MO;
          const HO = OO.nowMs() > DO.manifest.endedAtMs + jO,
            IO = new Map;
          for (const {
              header: kO,
              sequence: aO,
              progress: QO
            }
            of MO.video)
            if (null !== aO && null === iO(DO, kO.segmentId, QO)) {
              let DO;
              try {
                DO = await OO.releaseJoined(SO, aO)
              } catch (uO) {
                if (!HO) {
                  TO.add(kO.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${aO} in time; uploading it from the journal.`, uO), DO = null
              }
              null !== DO && IO.set(kO.segmentId, DO)
            } return {
            ...MO,
            joined: IO
          }
        }(OO, DO, await OO.store.read(DO), TO)
      } catch (ZO) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${DO.recordingId}; trying again later.`, ZO), {
          ...MO,
          outcome: "retryLater"
        }
      }
      const HO = [],
        IO = {
          ...DO.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...SO.dom.length + SO.domTails.length > 0 ? {
            domSegments: HO
          } : {}
        },
        uO = () => IO.videoSegments.length + IO.telemetrySegments.length + HO.length > 0,
        kO = function(OO, DO) {
          let MO = OO.video.reduce(((OO, DO) => {
            let {
              sequence: MO
            } = DO;
            return null === MO ? OO : Math.max(OO, MO + 1)
          }), DO.nextVideoSequence);
          return {
            segments: [...OO.video].sort(((OO, DO) => OO.header.segmentId - DO.header.segmentId)).map((TO => {
              var SO, HO, IO;
              let {
                header: uO,
                sequence: kO,
                progress: aO,
                chunks: QO
              } = TO;
              const LO = iO(DO, uO.segmentId, aO),
                gO = null === (SO = OO.joined) || void 0 === SO ? void 0 : SO.get(uO.segmentId),
                zO = null !== kO && void 0 !== gO ? {
                  sequence: kO,
                  ...gO.meta
                } : null !== kO && null !== LO ? {
                  sequence: kO,
                  ...LO.meta,
                  startMs: Math.round(LO.meta.startMs),
                  endMs: Math.round(LO.meta.endMs),
                  parts: LO.partsLanded
                } : null,
                EO = null !== (HO = null !== (IO = null === gO || void 0 === gO ? void 0 : gO.completeUntilUs) && void 0 !== IO ? IO : null === LO || void 0 === LO ? void 0 : LO.completeUntilUs) && void 0 !== HO ? HO : null,
                PO = function(OO) {
                  const DO = [...OO].sort(((OO, DO) => OO.index - DO.index)),
                    MO = [];
                  for (const TO of DO) {
                    if (0 === MO.length ? !TO.key : TO.index !== MO[0].index + MO.length) break;
                    MO.push(TO)
                  }
                  return MO
                }(null === EO ? QO : QO.filter((OO => OO.timestampUs >= EO))),
                xO = 0 === PO.length ? null : {
                  sequence: MO++,
                  header: {
                    ...uO,
                    firstTimestampUs: PO[0].timestampUs
                  },
                  chunks: PO
                };
              return {
                segmentId: uO.segmentId,
                landed: zO,
                tail: xO
              }
            })),
            nextSequence: MO
          }
        }(SO, DO),
        aO = function(OO, DO) {
          var MO;
          let TO = OO.dom.reduce(((OO, DO) => {
            let {
              sequence: MO
            } = DO;
            return Math.max(OO, MO + 1)
          }), null !== (MO = DO.nextDomSequence) && void 0 !== MO ? MO : 0);
          const SO = [...OO.domTails].sort(((OO, DO) => OO.chunkIndex - DO.chunkIndex || OO.fromChar - DO.fromChar)),
            HO = [];
          for (const IO of SO) {
            const OO = HO[HO.length - 1],
              DO = (null === OO || void 0 === OO ? void 0 : OO.chunkIndex) === IO.chunkIndex;
            IO.fromChar === (DO ? OO.text.length : 0) && (DO ? (OO.text += IO.text, OO.last = IO) : HO.push({
              chunkIndex: IO.chunkIndex,
              sequence: TO++,
              text: IO.text,
              last: IO
            }))
          }
          return {
            tails: HO,
            nextSequence: TO
          }
        }(SO, DO),
        QO = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let LO = !1;
      const gO = async () => {
        if (0 !== QO.timelineUuids.length) try {
          await OO.store.forgetSent(DO, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: QO.timelineUuids
          })
        } catch (ZO) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${DO.recordingId} from its journal.`, ZO)
        }
      }, zO = async SO => {
        let HO = !1;
        if (uO()) {
          const uO = await XO(OO, DO, IO);
          if ("retryLater" === SO && "uploaded" === uO) {
            HO = !0;
            try {
              var LO;
              const MO = aO.tails.find((OO => {
                  let {
                    chunkIndex: DO
                  } = OO;
                  return !QO.domTailChunks.includes(DO)
                })),
                TO = null !== (LO = null === MO || void 0 === MO ? void 0 : MO.sequence) && void 0 !== LO ? LO : aO.nextSequence;
              await OO.store.forgetSent({
                ...DO,
                nextVideoSequence: kO.nextSequence,
                nextDomSequence: TO
              }, QO)
            } catch (ZO) {
              console.warn(`Session replay couldn't drop what it sent of ${DO.recordingId} from its journal.`, ZO)
            }
          }
          if ("refused" === uO && TO.size > 0) return {
            ...MO,
            outcome: "refused"
          }
        }
        return "retryLater" !== SO || HO || await gO(), {
          ...MO,
          outcome: SO
        }
      };
      for (const {
          segmentId: EO,
          landed: XO,
          tail: KO
        }
        of kO.segments)
        if (!TO.has(EO)) {
          if (null !== XO && IO.videoSegments.push(XO), null !== KO) {
            const TO = await xO(OO, DO, {
              kind: "video",
              sequence: KO.sequence,
              contentType: "video/mp4",
              bytes: () => OO.mux(KO.header, KO.chunks)
            });
            if ("retryLater" === TO) return await zO(TO);
            "refused" === TO ? LO = !0 : (IO.videoSegments.push({
              sequence: KO.sequence,
              ...eO(KO.header, KO.chunks)
            }), MO.videoSegments++)
          }
          QO.videoSegmentIds.push(EO)
        } const PO = [...SO.telemetry].sort(((OO, DO) => OO.sequence - DO.sequence));
      for (const EO of PO) {
        const TO = EO.landed ? "uploaded" : await xO(OO, DO, {
          kind: "telemetry",
          sequence: EO.sequence,
          contentType: "application/octet-stream",
          bytes: async () => EO.bytes
        });
        if ("retryLater" === TO) return await zO(TO);
        QO.telemetrySequences.push(EO.sequence), "refused" !== TO ? (IO.telemetrySegments.push({
          sequence: EO.sequence,
          startMs: Math.round(EO.startMs),
          endMs: Math.round(EO.endMs)
        }), MO.telemetrySegments++) : LO = !0
      }
      const pO = [...SO.dom].sort(((OO, DO) => OO.sequence - DO.sequence));
      for (const {
          sequence: EO,
          chunk: XO,
          bytes: KO
        }
        of pO) {
        const TO = null === KO ? "uploaded" : await xO(OO, DO, {
          kind: "dom",
          sequence: EO,
          contentType: "application/octet-stream",
          bytes: async () => KO
        });
        if ("retryLater" === TO) return await zO(TO);
        QO.domSequences.push(EO), HO.push({
          sequence: EO,
          ...XO
        }), "uploaded" === TO && MO.domSegments++
      }
      for (const {
          chunkIndex: EO,
          sequence: XO,
          text: KO,
          last: UO
        }
        of aO.tails) {
        let TO;
        const SO = await xO(OO, DO, {
          kind: "dom",
          sequence: XO,
          contentType: "application/octet-stream",
          bytes: async () => (TO = await OO.packDom(KO), TO.bytes.buffer)
        });
        if ("retryLater" === SO) return await zO(SO);
        if (QO.domTailChunks.push(EO), "refused" === SO) {
          LO = !0;
          continue
        }
        const {
          bytes: IO,
          inflatedBytes: uO
        } = TO, {
          startMs: kO,
          endMs: aO,
          summary: gO
        } = UO;
        HO.push({
          sequence: XO,
          startMs: kO,
          endMs: aO,
          byteLength: IO.byteLength,
          summary: {
            ...gO,
            size: uO
          }
        }), MO.domSegments++
      }
      const wO = await async function(OO, DO, MO, TO) {
        var SO;
        const HO = null === (SO = DO.endpoints) || void 0 === SO ? void 0 : SO.timeline;
        let IO = 0;
        if (void 0 === HO || 0 === MO.timeline.length) return {
          outcome: "done",
          sentEvents: IO
        };
        const uO = [...MO.timeline].sort(((OO, DO) => OO.event.timestampMs - DO.event.timestampMs)).map((OO => {
            let {
              event: DO
            } = OO;
            return DO
          })),
          kO = (0, EO.i)(DO.uploadToken, uO, HO, OO.nowMs());
        for (const [aO, QO] of kO.entries()) {
          if (!OO.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: IO
          };
          const DO = await OO.postTimeline(HO.url, {
            ...QO,
            sentAtMs: OO.nowMs()
          });
          if ("retryLater" === DO) return {
            outcome: DO,
            sentEvents: IO
          };
          if ("refused" === DO) {
            for (const {
                uuid: OO
              }
              of kO.slice(aO).flatMap((OO => OO.events))) TO.timelineUuids.push(OO);
            return {
              outcome: "done",
              sentEvents: IO
            }
          }
          for (const {
              uuid: OO
            }
            of QO.events) TO.timelineUuids.push(OO);
          "uploaded" === DO && (IO += QO.events.length)
        }
        return {
          outcome: "done",
          sentEvents: IO
        }
      }(OO, DO, SO, QO);
      if (MO.timelineEvents = wO.sentEvents, TO.size > 0 || "retryLater" === wO.outcome) return await zO("retryLater");
      if (!uO()) return LO ? {
        ...MO,
        outcome: "refused"
      } : wO.sentEvents > 0 ? {
        ...MO,
        outcome: "uploaded"
      } : MO;
      const CO = await XO(OO, DO, IO);
      return "retryLater" === CO && await gO(), {
        ...MO,
        outcome: CO
      }
    }
    var fO = MO(42522),
      NO = MO(42534);
    async function lO() {
      const OO = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!gO.d.supported || void 0 === OO) return;
      const DO = new gO.d,
        MO = new fO.d,
        kO = new HO.c,
        aO = await async function(OO) {
          const DO = [];
          for (const TO of await OO.store.listRecordings()) {
            let SO = {
              recordingId: TO.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await OO.withLock(TO.recordingId, (async () => {
                const DO = (await OO.store.listRecordings()).find((OO => {
                  let {
                    recordingId: DO
                  } = OO;
                  return DO === TO.recordingId
                }));
                if (void 0 !== DO) {
                  try {
                    SO = await WO(OO, DO)
                  } catch (MO) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${TO.recordingId}; forgetting it.`, MO), SO = {
                      ...SO,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== SO.outcome && await OO.store.deleteRecording(TO.recordingId)
                } else SO = {
                  ...SO,
                  outcome: "nothing"
                }
              }))
            } catch (MO) {
              console.warn(`Session replay couldn't forget ${TO.recordingId}'s journal.`, MO)
            }
            DO.push(SO)
          }
          return DO
        }({
          store: DO,
          transportFor: OO => {
            var DO;
            return new NO.e((null !== (DO = OO.endpoints) && void 0 !== DO ? DO : (0, uO.b)()).segmentUploadUrl, {
              relay: MO.for(OO)
            })
          },
          postManifest: (OO, DO) => {
            var MO;
            return (0, LO.e)((null !== (MO = OO.endpoints) && void 0 !== MO ? MO : (0, uO.b)()).manifestUrl, DO)
          },
          withLock: async (DO, MO) => {
            await OO.request((0, zO.q)(DO), {
              ifAvailable: !0
            }, (async OO => {
              null !== OO && await MO()
            }))
          },
          postTimeline: EO.e,
          mux: yO,
          packDom: OO => kO.pack(OO).catch((() => (0, IO.c)(OO))),
          releaseJoined: QO,
          nowMs: Date.now,
          lateUploadUntilMs: OO => {
            var DO;
            return null !== (DO = OO.lateUploadUntilMs) && void 0 !== DO ? DO : OO.expiresAtMs + TO.d
          },
          mayStartUpload: () => !0
        }).finally((() => {
          kO.close()
        }));
      for (const TO of aO) "live" !== TO.outcome && console.info(`Session replay: ${TO.outcome} what an earlier page load left of ${TO.recordingId} (${TO.videoSegments} video, ${TO.telemetrySegments} telemetry, ${TO.domSegments} page recording, ${TO.timelineEvents} timeline events).`);
      0 === (await DO.listRecordings()).length && SO.g.removeItem(zO.j)
    }
  },
  42598: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => kO,
      h: () => uO,
      i: () => IO
    });
    var TO = MO(42509),
      SO = MO(1520);
    const HO = 3e4;

    function IO(OO, DO, MO, SO) {
      const HO = (0, TO.i)(JSON.stringify({
          uploadToken: OO,
          sentAtMs: SO,
          events: []
        })),
        IO = [];
      let uO = [],
        kO = HO;
      for (const aO of DO) {
        const DO = (0, TO.i)(JSON.stringify(aO)) + 1;
        uO.length > 0 && (uO.length >= MO.maxEvents || kO + DO > MO.maxBodyBytes) && (IO.push({
          uploadToken: OO,
          sentAtMs: SO,
          events: uO
        }), uO = [], kO = HO), uO.push(aO), kO += DO
      }
      return uO.length > 0 && IO.push({
        uploadToken: OO,
        sentAtMs: SO,
        events: uO
      }), IO
    }
    async function uO(OO) {
      if (!OO.ok) return {
        outcome: 408 === OO.status || 429 === OO.status || OO.status >= 500 ? "retryLater" : "dropped"
      };
      const DO = await OO.json();
      return "rejected" in DO ? {
        outcome: DO.retryable ? "retryLater" : "refused",
        reason: DO.reason
      } : {
        outcome: "sent"
      }
    }
    async function kO(OO, DO, MO) {
      const TO = (0, SO.A)(HO);
      try {
        const HO = await fetch(OO, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(DO),
            signal: void 0 === MO ? TO : (0, SO.n)([TO, MO])
          }),
          {
            outcome: IO,
            reason: kO
          } = await uO(HO);
        return "refused" === IO || "dropped" === IO ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==kO&&void 0!==kO?kO:HO.status}`), IO) : "sent" === IO ? "uploaded" : "retryLater"
      } catch (IO) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", IO), "retryLater"
      }
    }
  },
  42689: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);