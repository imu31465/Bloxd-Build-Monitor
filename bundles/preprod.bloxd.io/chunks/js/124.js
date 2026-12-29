export const id = 124;
export const ids = [124];
export const modules = {
  8612: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => qk,
      Bb: () => Kk,
      Bc: () => ak,
      Cb: () => dk,
      Dc: () => Ik,
      Eb: () => Yk,
      F: () => Ge,
      Fc: () => sk,
      Hb: () => Gk,
      Hc: () => Nk,
      I: () => ck,
      J: () => xk,
      Jc: () => Se,
      Lb: () => jk,
      Lc: () => Fk,
      M: () => rk,
      Nc: () => ee,
      Oc: () => Ce,
      P: () => ie,
      Pb: () => Vk,
      Qb: () => fk,
      Sc: () => Dk,
      T: () => Qk,
      Tc: () => Ek,
      Ub: () => nk,
      Uc: () => Te,
      V: () => hk,
      Vc: () => Sk,
      Wb: () => tk,
      Wc: () => Ve,
      Yb: () => Hk,
      Z: () => we,
      _: () => Pk,
      ab: () => zk,
      ac: () => vk,
      c: () => pk,
      cb: () => Lk,
      ec: () => Wk,
      fb: () => wk,
      fc: () => mk,
      g: () => lk,
      h: () => Uk,
      jb: () => ik,
      jc: () => oe,
      l: () => Rk,
      lc: () => Xe,
      mb: () => Xk,
      ob: () => Tk,
      p: () => Ak,
      pc: () => ke,
      q: () => yk,
      qc: () => Ok,
      rc: () => Bk,
      sb: () => Mk,
      u: () => Jk,
      vb: () => Ye,
      vc: () => gk,
      x: () => bk,
      xb: () => uk,
      xc: () => Zk
    });
    const Xk = 42,
      Sk = 33.333333333333336,
      Tk = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31,
        NetDrainUs: 32,
        NetKeptStreak: 33,
        RenderSendsUs: 34,
        RenderPrepUs: 35,
        RenderDrawUs: 36,
        RenderEmitUs: 37,
        UploadBytes: 38,
        UploadImageBytes: 39,
        UploadLargestImage: 40,
        GrowthCopyBytes: 41
      },
      wk = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      ik = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Gk = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Vk = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Yk = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256,
        PlaceWaitOut: 512,
        PlacedLateNear: 1024,
        PlacedLateFar: 2048
      },
      dk = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      uk = 22,
      Kk = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13,
        WorldgenResults: 14,
        WorldgenWorkerMs: 15,
        WorldgenKept: 16,
        WorldgenReplaced: 17,
        RequestsWaiting: 18,
        OldestRequestMs: 19,
        ChunksWanted: 20,
        JobsQueued: 21
      },
      Qk = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      Jk = {
        Block: 0,
        CanChange: 1,
        Rule: 2,
        Area: 3,
        Refused: 6,
        Capture: 12,
        Undos: 13,
        UndoAgeMs: 14,
        AltHeld: 15,
        BreakHeld: 16,
        Words: 17
      },
      Pk = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      xk = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      ck = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      Ak = {
        Leaves: 1,
        SnowDrop: 2,
        SnowFlurry: 4,
        Ice: 8,
        Fireflies: 16,
        Water: 32,
        WaterDrip: 64,
        CrystalGlint: 128,
        OreGlint: 256
      },
      yk = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      Uk = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      Rk = 16,
      lk = 524288,
      pk = 1048576,
      nk = 8,
      fk = 1,
      Zk = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6,
        Stale: 7,
        Audit: 8
      },
      ak = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      qk = 6,
      bk = 1,
      rk = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Mk = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      jk = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Lk = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      zk = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      hk = 4,
      Dk = 4,
      Ek = 65535,
      sk = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      Ik = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      tk = 88,
      Wk = 0,
      Hk = 24,
      vk = 48,
      mk = 80,
      Ok = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      gk = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Nk = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Bk = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      Fk = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      ke = 65535,
      ee = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Ce = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Xe = 2,
      Se = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      oe = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Te = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      we = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      ie = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      Ge = 8,
      Ve = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      Ye = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  44646: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Jk,
      e: () => Ak,
      i: () => ck,
      j: () => Pk
    });
    var Xk = Ck(26),
      Sk = Ck(44655),
      Tk = Ck(42602),
      wk = Ck(44657),
      ik = Ck(44638),
      Gk = Ck(44664),
      Vk = Ck(44683);

    function Yk(kk) {
      var ek, Ck;
      const Xk = (0, Tk.f)();
      return Xk ? null === (ek = (0, Sk.d)(Xk.api, kk[0], kk[1], kk[2])) || void 0 === ek || null === (Ck = ek.persisted) || void 0 === Ck ? void 0 : Ck.shared : void 0
    }

    function dk(kk) {
      return `${kk[0]},${kk[1]},${kk[2]}`
    }
    const uk = new Map;
    let Kk = null,
      Qk = 0;

    function Jk() {
      return Qk
    }

    function Pk(kk) {
      const ek = null !== Kk && Kk.key === dk(kk.pos) ? Kk.type : null;
      if (null === ek) return kk;
      let Ck = null;
      if ("Iron" === ek) {
        const {
          cachedPasskey: ek,
          ...Xk
        } = xk(kk.pos);
        Ck = {
          bi: null !== ek && void 0 !== ek ? ek : [0, 0, 0, 0],
          ...Xk
        }
      }
      return {
        ...kk,
        type: ek,
        ironChest: Ck
      }
    }

    function xk(kk) {
      const ek = Yk(kk),
        Ck = null === ek || void 0 === ek ? void 0 : ek.ownerDbId,
        Xk = function(kk) {
          var ek;
          let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk(kk);
          const Xk = dk(kk),
            Sk = uk.get(Xk);
          return Sk ? Sk.lastOpened < (null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.passkeyLastUpdated) && void 0 !== ek ? ek : 0) ? (uk.delete(Xk), null) : [...Sk.bi] : null
        }(kk, ek);
      return void 0 === Ck ? {
        cachedPasskey: Xk
      } : {
        ownerDbId: Ck,
        cachedPasskey: Xk
      }
    }(0, Vk.g)(wk.e, (kk => {
      const ek = (0, Gk.g)(wk.e, kk);
      if (!(0, Gk.e)(ek) || ek.ST) return;
      if (Qk++, !ek.Fo || null === ek.CT) return void(Kk = null);
      const Ck = dk(ek.CT);
      Kk = {
        key: Ck,
        type: ek.eT
      }, null !== ek.XT && uk.set(Ck, {
        bi: [...ek.XT],
        lastOpened: Date.now()
      })
    })), (0, Vk.d)((() => {
      uk.clear(), Kk = null, Qk++
    })), (0, Vk.e)((() => {
      Xk.k.Xd("gameConnectionResumed"), null !== Kk && (Kk = null, Qk++, Xk.k.Xd("chestToggleFromServer", !1, !0))
    }));
    const ck = {
        boardEditRequested: {
          watch: kk => (0, Xk.l)("EditBoard", (ek => {
            let {
              pos: Ck
            } = ek;
            if (null === Ck) return void kk(null);
            const Xk = (0, Tk.f)(),
              Sk = (0, Tk.o)();
            Xk && Sk && kk(Sk.readBoardToEdit(Xk.api, Xk.chunks, Ck))
          }))
        },
        ironChestOpenRequested: {
          watch: kk => (0, Xk.l)("OpenIronChest", (ek => {
            let {
              pos: Ck
            } = ek;
            kk(function(kk) {
              return {
                pos: kk,
                ...xk(kk)
              }
            }(Ck))
          }))
        }
      },
      Ak = {
        writeOnBoard(kk) {
          var ek;
          let {
            pos: Ck,
            text: Xk,
            iG: Sk,
            textSize: wk
          } = kk;
          null === (ek = (0, Tk.f)()) || void 0 === ek || ek.send(ik.c.UpdateBoard, (0, ik.U)({
            TG: Ck,
            wG: Xk,
            iG: Sk,
            GG: wk
          }))
        },
        writeBook(kk) {
          var ek;
          let {
            pages: Ck,
            title: Xk,
            published: Sk
          } = kk;
          null === (ek = (0, Tk.f)()) || void 0 === ek || ek.send(ik.c.UpdateBook, (0, ik.X)({
            xw: Ck,
            Aw: Xk,
            yw: Sk
          }))
        },
        writeNameTag(kk) {
          var ek;
          null === (ek = (0, Tk.f)()) || void 0 === ek || ek.send(ik.c.UpdateNameTag, kk)
        },
        setCustomLobbyBlock(kk) {
          let {
            pos: ek,
            blockName: Ck
          } = kk;
          const Xk = (0, Tk.o)(),
            Sk = (0, Tk.f)();
          Xk && Sk && Sk.send(ik.c.SetCustomLobbyBlock, (0, ik.K)({
            Ei: Xk.blockIdOf(Ck),
            Di: ek
          }))
        }
      }
  },
  44698: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => dk,
      f: () => wk,
      g: () => Yk
    });
    var Xk = Ck(44626),
      Sk = Ck(8602),
      Tk = Ck(42602);

    function wk() {
      var kk;
      const ek = null === (kk = (0, Tk.f)()) || void 0 === kk ? void 0 : kk.api.localId;
      return void 0 === ek || ek === Xk.$c ? null : String(ek)
    }
    const ik = new Set;
    let Gk = null;

    function Vk() {
      const kk = (0, Tk.f)();
      if (null === kk) return;
      let ek = null;
      for (const Xk of ik) try {
        Xk.follow(kk)
      } catch (Ck) {
        ek ??= {
          error: Ck
        }
      }
      if (null !== ek) throw ek.error
    }

    function Yk(kk) {
      let ek = null,
        Ck = null,
        Xk = !1;
      const wk = {
        follow(Sk) {
          if (Xk || Sk === ek) return;
          const Tk = Ck;
          if (ek = Sk, Ck = null, null === Tk || void 0 === Tk || Tk(), Xk) return;
          const wk = kk(Sk);
          Xk ? wk() : Ck = wk
        }
      };
      ik.add(wk), Gk ??= (0, Sk.v)(Vk);
      const Yk = () => {
          var kk;
          (Xk = !0, ik.delete(wk), 0 === ik.size) && (null === (kk = Gk) || void 0 === kk || kk(), Gk = null);
          const Sk = Ck;
          ek = null, Ck = null, null === Sk || void 0 === Sk || Sk()
        },
        dk = (0, Tk.f)();
      if (null !== dk) try {
        wk.follow(dk)
      } catch (uk) {
        throw Yk(), uk
      }
      return Yk
    }

    function dk(kk, ek, Ck) {
      return {
        current: () => {
          const Ck = (0, Tk.f)();
          return null === Ck ? ek : kk(Ck)()
        },
        watch: ek => Yk((Xk => {
          const Sk = kk(Xk);
          let Tk = Sk();
          return ek(Tk), Ck((() => {
            const kk = Sk();
            kk !== Tk && (Tk = kk, ek(kk))
          }))
        }))
      }
    }
  },
  44692: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Vk
    });
    var Xk = Ck(42602),
      Sk = Ck(44698),
      Tk = Ck(44703);

    function wk() {
      var kk, ek;
      return null !== (kk = null === (ek = (0, Xk.f)()) || void 0 === ek ? void 0 : ek.itemBridgeSources) && void 0 !== kk ? kk : Tk.d
    }

    function ik(kk) {
      return {
        current: () => wk().states[kk].current(),
        watch: ek => (0, Sk.g)((Ck => {
          const Xk = Ck.itemBridgeSources.states[kk];
          return ek(Xk.current()), Xk.watch(ek)
        }))
      }
    }

    function Gk(kk) {
      return {
        watch: ek => (0, Sk.g)((Ck => Ck.itemBridgeSources.events[kk].watch(ek)))
      }
    }
    const Vk = {
      states: {
        inventory: ik("inventory"),
        hotbar: ik("hotbar"),
        crafting: ik("crafting"),
        heldItemAim: ik("heldItemAim")
      },
      events: {
        hotbarSlotRequested: Gk("hotbarSlotRequested"),
        hotbarScrolled: Gk("hotbarScrolled"),
        numberKeyPressed: Gk("numberKeyPressed"),
        inventoryDropRequested: Gk("inventoryDropRequested"),
        chestToggled: Gk("chestToggled"),
        chestRefreshed: Gk("chestRefreshed"),
        inventorySynced: Gk("inventorySynced"),
        enchantingTableOpened: Gk("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: kk => wk().commands.selectHotbarSlot(kk),
        removeInventoryItem: kk => wk().commands.removeInventoryItem(kk),
        swapInventorySlots: kk => wk().commands.swapInventorySlots(kk),
        moveInventoryItem: kk => wk().commands.moveInventoryItem(kk),
        quickMoveInventoryItem: kk => wk().commands.quickMoveInventoryItem(kk),
        closeChest: kk => wk().commands.closeChest(kk),
        focusCrafting: kk => wk().commands.focusCrafting(kk),
        craftRecipe: kk => wk().commands.craftRecipe(kk),
        salvageItem: kk => wk().commands.salvageItem(kk),
        enchantItem: kk => wk().commands.enchantItem(kk)
      },
      queries: {
        enchantingOffer: kk => wk().queries.enchantingOffer(kk)
      }
    }
  },
  44631: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => nk,
      d: () => pk,
      g: () => fk,
      j: () => lk,
      m: () => Uk
    });
    var Xk = Ck(44714),
      Sk = Ck(745),
      Tk = Ck(2792),
      wk = Ck(2797),
      ik = Ck(6931),
      Gk = Ck(43160),
      Vk = Ck(1808),
      Yk = Ck(42602),
      dk = Ck(8398),
      uk = Ck(4728),
      Kk = Ck(44638),
      Qk = Ck(44646),
      Jk = Ck(44692);
    let Pk = null;

    function xk(kk) {
      const ek = new Map,
        Ck = Ck => {
          if ("string" !== typeof Ck) return;
          let Xk = ek.get(Ck);
          return void 0 === Xk && (Xk = kk(Ck), void 0 !== Xk && ek.set(Ck, Xk)), Xk
        };
      return new Proxy({}, {
        get: (kk, ek) => Ck(ek),
        has: (kk, ek) => void 0 !== Ck(ek)
      })
    }

    function ck(kk) {
      const ek = (0, ik.d)(kk);
      return void 0 !== ek && (0, ik.g)(ek) === kk
    }

    function Ak(kk) {
      var ek;
      const Ck = null === (ek = (0, Yk.f)()) || void 0 === ek ? void 0 : ek.tables;
      if (void 0 === Ck || !ck(kk)) return;
      const Xk = {
          displayName: Ck.getDisplayName(kk)
        },
        Sk = Ck.getItemStat(kk, "description");
      void 0 !== Sk && null !== Sk && (Xk.description = Sk);
      const {
        rootName: Tk
      } = Ck.getMetaInfo(kk);
      Tk !== kk && (Xk.rootName = Tk);
      const wk = Ck.getItemStat(kk, "armourReduction");
      return void 0 !== wk && null !== wk && (Xk.armourReduction = wk), Xk
    }(0, Yk.q)((kk => {
      Pk = kk
    }));
    const yk = (0, wk.f)("DisplayName", "Description");

    function Uk() {
      return Boolean(Tk.c.get("useInventory") && Tk.c.get("useFullInventory"))
    }
    let Rk = null;
    const lk = {
        inventory: function() {
          const kk = Jk.e.states.inventory;
          let ek = null;
          const Ck = kk => {
            var Ck;
            return null === kk.chest ? kk : ((null === (Ck = ek) || void 0 === Ck ? void 0 : Ck.from) === kk && ek.chestVersion === (0, Qk.c)() || (ek = {
              from: kk,
              chestVersion: (0, Qk.c)(),
              view: {
                ...kk,
                chest: (0, Qk.j)(kk.chest)
              }
            }), ek.view)
          };
          return {
            current: () => Ck(kk.current()),
            watch: ek => kk.watch((kk => {
              ek(Ck(kk))
            }))
          }
        }(),
        crafting: Jk.e.states.crafting,
        stationItems: {
          current() {
            var kk;
            return (null === (kk = Rk) || void 0 === kk ? void 0 : kk.namesVersion) !== (0, ik.h)() && (Rk = {
              namesVersion: (0, ik.h)(),
              items: {
                enchantable: xk((kk => {
                  const ek = (0, ik.d)(kk);
                  return void 0 !== ek && null !== Pk && Pk.enchantmentPerksOf(ek).length > 0 || void 0
                })),
                salvageable: xk((kk => !(!ck(kk) || null === (0, Gk.b)(kk)) || void 0))
              }
            }), Rk.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let kk = null;
          const ek = () => {
            var ek;
            return (null === (ek = kk) || void 0 === ek ? void 0 : ek.namesVersion) !== (0, ik.h)() && (kk = {
              namesVersion: (0, ik.h)(),
              infos: xk(Ak)
            }), kk.infos
          };
          return {
            current: ek,
            watch: Ck => (0, wk.k)((Xk => {
              Xk.some(yk) && (kk = null, Ck(ek()))
            }))
          }
        }(),
        creativeVisibility: (0, wk.h)((function() {
          const kk = {};
          for (const Sk of null !== (ek = null === (Ck = Pk) || void 0 === Ck ? void 0 : Ck.creativeItemIds()) && void 0 !== ek ? ek : []) {
            var ek, Ck, wk, Gk;
            const Vk = (0, ik.g)(Sk);
            if (void 0 === Vk) continue;
            const Yk = null !== (wk = Tk.c.get((0, Xk.f)(Vk, "showInCreativeInven"))) && void 0 !== wk ? wk : null === (Gk = Pk) || void 0 === Gk ? void 0 : Gk.showInCreativeInvenOf(Sk);
            "boolean" === typeof Yk && (kk[Vk] = Yk)
          }
          return {
            publicLobby: (0, Sk.B)((0, Vk.c)().lobbyName),
            shownInGame: kk
          }
        }), ["connectedGameChanged"], (0, wk.f)("ShowInCreativeInven")),
        fullInventory: (0, wk.h)(Uk, [], (0, wk.g)("useInventory", "useFullInventory"))
      },
      pk = {
        inventoryDropRequested: Jk.e.events.inventoryDropRequested,
        chestToggled: Jk.e.events.chestToggled,
        chestRefreshed: Jk.e.events.chestRefreshed,
        inventorySynced: Jk.e.events.inventorySynced,
        enchantingTableOpened: Jk.e.events.enchantingTableOpened
      },
      nk = {
        removeInventoryItem: Jk.e.commands.removeInventoryItem,
        swapInventorySlots: Jk.e.commands.swapInventorySlots,
        moveInventoryItem: Jk.e.commands.moveInventoryItem,
        quickMoveInventoryItem: Jk.e.commands.quickMoveInventoryItem,
        closeChest: Jk.e.commands.closeChest,
        setInventoryOpen(kk) {
          (0, dk.h)(uk.x.InventoryOpen, kk ? uk.x.InventoryOpen : 0)
        },
        focusCrafting: Jk.e.commands.focusCrafting,
        craftRecipe: Jk.e.commands.craftRecipe,
        salvageItem: Jk.e.commands.salvageItem,
        enchantItem: Jk.e.commands.enchantItem,
        changeIronChestPasskey(kk) {
          var ek;
          let {
            pos: Ck,
            bi: Xk
          } = kk;
          null === (ek = (0, Yk.f)()) || void 0 === ek || ek.send(Kk.c.ChangeIronChestPasskey, (0, Kk.j)({
            CT: Ck,
            bi: Xk
          }))
        },
        openIronChest(kk) {
          var ek;
          let {
            pos: Ck,
            bi: Xk
          } = kk;
          null === (ek = (0, Yk.f)()) || void 0 === ek || ek.send(Kk.c.OpenIronChest, (0, Kk.E)({
            CT: Ck,
            bi: Xk
          }))
        }
      },
      fk = {
        enchantingOffer: Jk.e.queries.enchantingOffer
      }
  },
  44655: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Vk,
      h: () => Gk,
      l: () => ik
    });
    var Xk = Ck(1573),
      Sk = Ck(44626);
    const Tk = new TextDecoder,
      wk = new TextEncoder;

    function ik(kk, ek) {
      const Ck = kk.queries.entityName(ek);
      if (Ck === Sk.Fc) return;
      const wk = kk.memoryData(kk.scratch(), 4 + Ck, 4, "entity_name's answer");
      if (!wk) return;
      const ik = wk.getUint32(0, !0),
        Gk = Tk.decode(new Uint8Array(wk.buffer, wk.byteOffset + 4, Ck));
      return (0, Xk.e)(Gk, !1, ik === Sk.Xd ? null : ik)
    }

    function Gk(kk, ek, Ck) {
      const Xk = wk.encode(Ck);
      if (Xk.length > Sk.Gb) return !1;
      const Tk = kk.memoryView(Uint8Array, kk.scratch(), Xk.length, "has_effect's name");
      return !!Tk && (Tk.set(Xk), 1 === kk.queries.hasEffect(ek, Xk.length))
    }

    function Vk(kk, ek, Ck, Xk) {
      const wk = kk.queries.blockData(ek, Ck, Xk);
      if (wk === Sk.Fc) return;
      const ik = kk.memoryView(Uint8Array, kk.scratch(), wk, "block_data's answer");
      return ik ? JSON.parse(Tk.decode(ik)) : void 0
    }
  },
  42553: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      g: () => Yk,
      i: () => wk,
      m: () => Sk,
      n: () => ik,
      r: () => Vk
    });
    class Xk extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Sk(kk) {
      return kk instanceof RangeError && /call stack/i.test(kk.message) || kk instanceof Error && "InternalError" === kk.name && /recursion/i.test(kk.message)
    }
    const Tk = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function wk(kk) {
      var ek;
      return kk instanceof WebAssembly.RuntimeError || kk instanceof Xk || Sk(kk) && Tk.test(null !== (ek = kk.stack) && void 0 !== ek ? ek : "")
    }

    function ik(kk, ek) {
      if (wk(kk)) throw kk;
      console.error(ek, kk)
    }

    function Gk(kk, ek, Ck, Sk, Tk) {
      if (ek % Sk !== 0 || ek + Ck > kk.byteLength) throw new Xk(`${Tk}: ${Ck} bytes at ${ek}, ${Sk}-aligned, outside ${kk.byteLength} bytes of memory`)
    }

    function Vk(kk, ek, Ck, Xk, Sk) {
      return 0 === Ck ? null : (Gk(ek, Ck, Xk * kk.BYTES_PER_ELEMENT, kk.BYTES_PER_ELEMENT, Sk), new kk(ek, Ck, Xk))
    }

    function Yk(kk, ek, Ck, Xk, Sk) {
      return 0 === ek ? null : (Gk(kk, ek, Ck, Xk, Sk), new DataView(kk, ek, Ck))
    }
  },
  42602: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk,
      e: () => xk,
      f: () => Jk,
      g: () => Pk,
      k: () => uk,
      n: () => Kk,
      o: () => Yk,
      q: () => dk,
      r: () => Qk
    });
    class Xk extends Error {
      constructor(kk) {
        super(`the join's code did not load: ${kk instanceof Error?kk.message:String(kk)}`, {
          cause: kk
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === kk || void 0 === kk ? void 0 : kk.request
      }
    }
    let Sk = null,
      Tk = null,
      wk = null;
    const ik = [];
    let Gk = null;

    function Vk(kk, ek) {
      try {
        kk(ek)
      } catch (Ck) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Ck)
      }
    }

    function Yk() {
      return Gk
    }

    function dk(kk) {
      null === Gk ? ik.push(kk) : Vk(kk, Gk)
    }

    function uk(kk) {
      return Sk ??= Promise.all([Ck.e(102), Ck.e(139), Ck.e(227), Ck.e(106), Ck.e(265), Ck.e(308), Ck.e(166), Ck.e(291), Ck.e(136), Ck.e(347), Ck.e(348), Ck.e(312), Ck.e(111), Ck.e(113), Ck.e(290), Ck.e(170), Ck.e(269), Ck.e(60), Ck.e(127), Ck.e(349), Ck.e(335), Ck.e(322), Ck.e(307), Ck.e(82)]).then((() => Ck(46023))).then((ek => {
        ek.loadAudio(kk), Gk = ek;
        for (const kk of ik.splice(0)) Vk(kk, ek);
        return ek
      })).catch((kk => {
        throw Sk = null, kk
      })), Sk
    }
    async function Kk(kk, ek) {
      try {
        const Ck = await uk(kk);
        await Ck.loadClientGame(ek)
      } catch (Ck) {
        throw new Xk(Ck)
      }
    }

    function Qk(kk, ek) {
      Tk = {
        running: kk,
        shell: ek
      }
    }

    function Jk() {
      return wk
    }
    async function Pk(kk) {
      const ek = Tk;
      if ((null === ek || void 0 === ek ? void 0 : ek.running) !== kk) throw new Error("the core's session has ended");
      const Ck = await uk(ek.shell.audio).catch((kk => {
        throw new Xk(kk)
      }));
      if (null !== wk) return wk;
      if (Tk !== ek || kk.isStopped) throw new Error("the core stopped while the game code loaded");
      if (wk = Ck.startGameHost(kk, ek.shell), null === wk) throw new Error("the core's shared tables didn't read, so the game can't start");
      return wk
    }

    function xk() {
      null !== wk && (null !== Gk ? Gk.endGameHost(wk) : wk.closeGame()), wk = null, Tk = null
    }
  },
  44714: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      f: () => ik
    });
    var Xk = Ck(156),
      Sk = Ck(10643);
    const Tk = new Set(Sk.i),
      wk = new Map;

    function ik(kk, ek) {
      let Ck = wk.get(ek);
      void 0 === Ck && (Ck = new Map, wk.set(ek, Ck));
      let Sk = Ck.get(kk);
      return void 0 === Sk && (Sk = `${kk}${(0,Xk.q)(ek)}`, Ck.set(kk, Sk)), Sk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);