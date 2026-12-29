export const id = 123;
export const ids = [123];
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
  40024: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Vk,
      d: () => Yk,
      f: () => wk
    });
    var Xk = Ck(116),
      Sk = Ck(782),
      Tk = Ck(6649);

    function wk(kk, ek, Ck) {
      if ("webgpu" === kk) return Ck ? ((0, Xk.seedGpuVendor)(Ck), {
        vendor: Ck,
        renderer: ""
      }) : null;
      try {
        const Ck = dk(kk, ek);
        "webgl" === kk && Ck && (0, Sk.H)(Ck);
        const wk = null === Ck || void 0 === Ck ? void 0 : Ck.getExtension("WEBGL_debug_renderer_info");
        if (Ck && wk) {
          const kk = String(Ck.getParameter(wk.UNMASKED_VENDOR_WEBGL)),
            ek = String(Ck.getParameter(wk.UNMASKED_RENDERER_WEBGL));
          return (0, Xk.seedGpuVendor)(kk), (0, Sk.P)(kk, ek), (0, Tk.o)(ek), {
            vendor: kk,
            renderer: ek
          }
        }
        Ck && (0, Sk.P)(String(Ck.getParameter(Ck.VENDOR)), String(Ck.getParameter(Ck.RENDERER)))
      } catch {}
      return (0, Tk.w)(), null
    }
    const ik = !0;
    let Gk = !1;

    function Vk(kk) {
      const ek = [];
      try {
        const Ck = dk("webgl", kk);
        if (Ck) {
          const kk = Ck.getExtension("WEBGL_debug_renderer_info"),
            Xk = [Ck.VENDOR, Ck.RENDERER, ...kk ? [kk.UNMASKED_VENDOR_WEBGL, kk.UNMASKED_RENDERER_WEBGL] : []];
          ek.push(...Xk.map((kk => String(Ck.getParameter(kk)))))
        }
      } catch {}
      const Ck = ek.join(" ");
      Gk = ik && /PowerVR|Imagination/.test(Ck) && Ck.includes("ANGLE"), Gk && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function Yk() {
      return Gk
    }

    function dk(kk, ek) {
      return "transferControlToOffscreen" in ek ? "webgl" === kk ? ek.getContext("webgl2") : ek.getContext("webgl") : ek.getContext("webgl2")
    }
  },
  40038: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Vk,
      e: () => uk,
      h: () => dk
    });
    var Xk = Ck(946),
      Sk = Ck(6524),
      Tk = Ck(116),
      wk = Ck(778),
      ik = Ck(1062);
    const Gk = new Set;

    function Vk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gk;
      if (ik.f) return;
      const ek = (0, Tk.pageOperatingSystem)();
      if ("android" !== ek && "windows" !== ek) return;
      if ("windows" === ek) {
        if ((0, ik.d)("webgl_default")) return;
        return kk => "qualcomm" === (0, Tk.normaliseGpuVendor)((0, wk.e)(kk).vendor)
      }
      const Ck = (0, Xk.x)();
      return null !== Ck && kk.has(Ck) ? kk => (0, Xk.u)((0, wk.e)(kk).vendor, Ck) : "compat" === (0, Sk.d)() ? function(kk) {
        if (null !== kk && Sk.c.has(kk)) return;
        return ek => {
          const {
            vendor: Ck,
            architecture: ik
          } = (0, wk.e)(ek);
          return null !== kk ? function(kk, ek) {
            return (0, Xk.u)(kk, ek) || (0, Xk.k)(kk, "") === ek
          }(Ck, kk) : !Yk.has((0, Tk.normaliseGpuVendor)(Ck)) && !Sk.c.has((0, Xk.k)(Ck, ik))
        }
      }(Ck) : void 0
    }
    const Yk = new Set(["arm", "powervr"]);

    function dk(kk, ek) {
      return "override" === kk ? () => !0 : ek()
    }
    async function uk() {
      try {
        const kk = Vk(),
          ek = navigator.gpu;
        if (void 0 === kk || void 0 === ek) return !1;
        const Ck = await (0, wk.l)(ek, {
          seed: !1,
          compatibility: kk
        });
        return "string" !== typeof Ck && Ck.compatibility && !(0, wk.h)(Ck.adapter)
      } catch (kk) {
        return console.error("WebGPU compatibility-mode adapter request failed.", kk), !1
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);