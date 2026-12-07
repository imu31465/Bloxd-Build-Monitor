export const id = 119;
export const ids = [119];
export const modules = {
  6817: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      $b: () => Rb,
      A: () => zb,
      Ab: () => Bb,
      B: () => Sb,
      E: () => rb,
      Eb: () => ib,
      F: () => Yb,
      Fb: () => pb,
      Gb: () => Kb,
      I: () => Hb,
      J: () => sb,
      Jb: () => hb,
      K: () => db,
      M: () => wb,
      Mb: () => Wb,
      Q: () => Xb,
      Qb: () => Cb,
      Sb: () => ub,
      Tb: () => cb,
      U: () => Fb,
      V: () => Ab,
      Vb: () => Jb,
      W: () => fb,
      Wb: () => eb,
      Xb: () => Ub,
      _: () => xb,
      _b: () => Vb,
      b: () => lb,
      cb: () => mb,
      e: () => ab,
      gb: () => kb,
      h: () => vb,
      hb: () => Tb,
      ib: () => Mb,
      j: () => Nb,
      kb: () => jb,
      mb: () => Ib,
      n: () => nb,
      o: () => Gb,
      ob: () => ob,
      p: () => gb,
      pb: () => Eb,
      rb: () => Db,
      t: () => Zb,
      tb: () => yb,
      vb: () => qb,
      wb: () => Ob,
      x: () => Pb,
      xb: () => tb
    });
    const Yb = 32,
      Vb = 33.333333333333336,
      Hb = {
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
        LoadSteps: 31
      },
      Sb = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      rb = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      fb = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      mb = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Ab = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      Fb = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      wb = 14,
      Xb = {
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
        FirstViewGapMs: 13
      },
      Gb = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      Tb = 8,
      kb = 1,
      ib = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      ab = 6,
      lb = 1,
      Nb = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      sb = {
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
      xb = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      zb = {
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
      Pb = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      gb = 4,
      Jb = 4,
      eb = 65535,
      Kb = {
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
      pb = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Mb = 88,
      ob = 0,
      jb = 24,
      Ib = 48,
      Eb = 80,
      Ob = {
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
      Bb = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      hb = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      tb = {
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
      Cb = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      qb = 65535,
      ub = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      cb = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      yb = 2,
      Wb = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Db = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Ub = {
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
      Zb = {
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
      nb = {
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
      vb = 8,
      Rb = {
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
      db = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  6814: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      $d: () => cb,
      A: () => TL,
      Ab: () => QL,
      Ae: () => Ib,
      Bd: () => Yb.Wb,
      C: () => Rb,
      Cc: () => Yb.mb,
      D: () => Yb.n,
      Db: () => VL,
      Dd: () => Yb._b,
      Ee: () => fb,
      F: () => mb,
      Fb: () => Yb.Q,
      Gc: () => Yb.ob,
      Gd: () => Hb,
      H: () => Yb.o,
      Hc: () => Yb.pb,
      I: () => bL,
      Ic: () => Yb.vb,
      Ie: () => Bb,
      Jb: () => Yb.W,
      Kd: () => ib,
      Lb: () => Vb.d,
      Lc: () => kL,
      Ld: () => AL,
      M: () => Yb.p,
      Me: () => aL,
      Nb: () => gb,
      Ne: () => Gb,
      O: () => nb,
      Pc: () => wL,
      Pd: () => Cb,
      Q: () => Yb.A,
      Qb: () => hb,
      Qd: () => ub,
      Sb: () => Mb,
      T: () => Yb.B,
      Tc: () => SL,
      U: () => Yb.E,
      Ud: () => tb,
      Vd: () => Wb,
      Wb: () => Kb,
      Wc: () => Yb.wb,
      Y: () => Fb,
      Yc: () => Yb.xb,
      Z: () => lb,
      _: () => Yb.F,
      _b: () => Yb._,
      ad: () => Yb.Ab,
      cb: () => Yb.I,
      cc: () => ob,
      ce: () => Ub,
      d: () => YL,
      dc: () => xb,
      de: () => Db,
      ec: () => fL,
      ed: () => db,
      fe: () => mL,
      gb: () => qb,
      h: () => kb,
      hd: () => Yb.Fb,
      he: () => iL,
      ic: () => Nb,
      j: () => Tb,
      kb: () => rL,
      l: () => FL,
      lc: () => XL,
      ld: () => Yb.Gb,
      le: () => sb,
      m: () => Jb,
      mb: () => Ab,
      md: () => Yb.Jb,
      n: () => Pb,
      nb: () => Yb.J,
      p: () => Yb.h,
      pc: () => Vb.i,
      pd: () => Yb.Qb,
      pe: () => Zb,
      qd: () => Yb.Sb,
      rb: () => yb,
      rd: () => Yb.Tb,
      s: () => GL,
      sd: () => wb,
      t: () => pb,
      tb: () => LL,
      tc: () => ab,
      te: () => Ob,
      u: () => Sb,
      uc: () => HL,
      ud: () => eb,
      vb: () => vb,
      vc: () => Yb.ib,
      w: () => jb,
      we: () => Eb,
      xb: () => Yb.M,
      xd: () => Yb.Vb,
      yc: () => Yb.kb
    });
    var Yb = Qb(6817),
      Vb = Qb(3789);
    const Hb = Math.round(1e3 / Yb._b),
      Sb = 4,
      rb = 2;

    function fb() {
      return crypto.getRandomValues(new Uint32Array(rb))
    }
    const mb = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Ab = 16,
      Fb = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      wb = 3,
      Xb = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function Gb(bb) {
      return (bb.nametagsHidden ? zb.NametagsHidden : 0) | (bb.crouchToggle ? zb.CrouchToggle : 0) | (bb.bhopDisabled ? zb.BhopDisabled : 0) | (bb.disableBobbing ? zb.DisableBobbing : 0) | (bb.hitFreezeOff ? zb.HitFreezeOff : 0) | (bb.hitFreezeFull ? zb.HitFreezeFull : 0) | (null !== bb.ezTowering ? zb.EzTowering : 0) | ("jump" === bb.ezTowering ? zb.EzTowerJump : 0) | (bb.ezBridging ? zb.EzBridging : 0) | (bb.showChunkBorders ? zb.ShowChunkBorders : 0) | (bb.touchWalk ? zb.TouchWalk : 0) | (bb.edgeGuard ? zb.EdgeGuard : 0) | (bb.edgeGuardLong ? zb.EdgeGuardLong : 0)
    }
    const Tb = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      kb = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      ib = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      ab = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      lb = 5,
      Nb = 4294967295;

    function sb(bb) {
      const Lb = {
        off: 0,
        lit: Xb.CellLight,
        all: Xb.CellLight | Xb.CellLightUnlit
      } [bb.cellLight];
      return (bb.showFog ? Xb.ShowFog : 0) | (bb.lighting ? Xb.Lighting : 0) | (bb.chunkFade ? Xb.ChunkFade : 0) | Lb
    }
    const xb = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      zb = {
        NametagsHidden: 1,
        CrouchToggle: 2,
        BhopDisabled: 4,
        DisableBobbing: 8,
        EzTowering: 16,
        EzBridging: 32,
        ShowChunkBorders: 64,
        TouchWalk: 128,
        EdgeGuard: 256,
        EdgeGuardLong: 512,
        EzTowerJump: 1024,
        HitFreezeOff: 2048,
        HitFreezeFull: 4096,
        All: 8191
      },
      Pb = {
        Release: 1,
        KeepTouches: 2
      },
      gb = {
        Point: 1,
        Stamped: 2
      },
      Jb = {
        Add: 1,
        Clear: 2
      },
      eb = 1,
      Kb = 8,
      pb = 16777215,
      Mb = 4,
      ob = {
        Resume: 1
      },
      jb = {
        Held: 1
      };

    function Ib(bb, Lb) {
      return (bb | Lb << 8) >>> 0
    }

    function Eb(bb) {
      return 255 & bb
    }

    function Ob(bb) {
      return bb >>> 8
    }

    function Bb(bb) {
      return bb + 3 & -4
    }
    const hb = 16777216,
      tb = 20;
    const Cb = 8,
      qb = 8,
      ub = 16777216,
      cb = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      yb = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      Wb = 16,
      Db = {
        Lost: 0,
        Gone: 1
      },
      Ub = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function Zb(bb) {
      return bb === Ub.WorldgenSeed || bb === Ub.Generate
    }
    const nb = 4,
      vb = 99,
      Rb = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      db = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      bL = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      LL = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      QL = 12,
      YL = 16,
      VL = 4,
      HL = 12,
      SL = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      rL = 4,
      fL = 8,
      mL = 8,
      AL = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      FL = {
        Crit: 1,
        HitSelf: 2
      },
      wL = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      XL = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      GL = 12,
      TL = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      kL = 67108864;

    function iL(bb) {
      for (const [Lb, Qb] of Object.entries(Yb.n))
        if (Qb === bb) return Lb;
      return `Unknown${bb}`
    }

    function aL(bb) {
      return {
        status: bb[Yb.I.Status],
        lastError: bb[Yb.I.LastError],
        lastErrorDetail: bb[Yb.I.LastErrorDetail],
        errorCount: bb[Yb.I.ErrorCount],
        frameIndex: bb[Yb.I.FrameIndex],
        tickIndex: bb[Yb.I.TickIndex],
        renderPending: bb[Yb.I.RenderPending],
        firstView: bb[Yb.I.FirstView],
        chunksCancelled: bb[Yb.I.ChunksCancelled]
      }
    }
  },
  6811: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      f: () => Hb,
      j: () => Vb
    });
    var Yb = Qb(6814);

    function Vb(bb) {
      return "none" !== bb
    }

    function Hb(bb, Lb) {
      if (!bb) return "none";
      switch (Lb) {
        case Yb.U.Drawn:
          return "drawn";
        case Yb.U.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function Sb(bb) {
      return "drawn" === bb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);