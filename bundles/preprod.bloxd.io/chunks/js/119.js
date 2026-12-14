export const id = 119;
export const ids = [119, 120];
export const modules = {
  7252: (TT, wT, NT) => {
    NT.d(wT, {
      $: () => hT,
      Bb: () => pT,
      C: () => UT,
      Db: () => PT,
      F: () => XT,
      H: () => xT,
      Hb: () => sT,
      J: () => YT,
      Lb: () => qT,
      M: () => dT,
      Nb: () => ST,
      O: () => rT,
      Q: () => fT,
      Rb: () => AT,
      T: () => Tw,
      U: () => mT,
      Ub: () => LT,
      Wb: () => eT,
      X: () => WT,
      Yb: () => zT,
      ab: () => VT,
      ac: () => OT,
      bb: () => GT,
      bc: () => aT,
      dc: () => nT,
      e: () => MT,
      ec: () => vT,
      fb: () => kT,
      gb: () => oT,
      gc: () => bT,
      i: () => DT,
      j: () => QT,
      kb: () => RT,
      kc: () => gT,
      lb: () => FT,
      m: () => uT,
      mb: () => ET,
      oc: () => ZT,
      pb: () => cT,
      q: () => tT,
      qc: () => yT,
      rb: () => KT,
      rc: () => HT,
      tb: () => iT,
      u: () => BT,
      vb: () => jT,
      x: () => lT,
      xb: () => CT,
      y: () => IT,
      yb: () => JT
    });
    const dT = 32,
      yT = 33.333333333333336,
      rT = {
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
      xT = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      YT = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      GT = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      oT = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      VT = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      hT = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      mT = 14,
      WT = {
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
      BT = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      FT = 8,
      RT = 1,
      ST = {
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
      AT = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      DT = 6,
      MT = 1,
      uT = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      fT = {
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
      kT = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      XT = {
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
      UT = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      lT = 4,
      bT = 4,
      gT = 65535,
      eT = {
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
      LT = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      ET = 88,
      iT = 0,
      cT = 24,
      KT = 48,
      jT = 80,
      PT = {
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
      qT = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      zT = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      sT = {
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
      aT = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      pT = 65535,
      nT = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      vT = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      JT = 2,
      OT = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      CT = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      ZT = {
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
      IT = {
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
      tT = {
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
      QT = 8,
      HT = {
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
      Tw = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7249: (TT, wT, NT) => {
    NT.d(wT, {
      $b: () => LT,
      $c: () => dT.Db,
      Ab: () => tT,
      Ad: () => mT,
      Bb: () => dT.U,
      Bc: () => AT,
      Bd: () => bT,
      Cc: () => rw,
      Ce: () => cT,
      D: () => QT,
      De: () => GT,
      Ed: () => dT.gc,
      F: () => dT.q,
      Fb: () => Nw,
      Fc: () => dT.mb,
      H: () => oT,
      Hb: () => yw,
      Hc: () => dT.pb,
      Hd: () => dT.kc,
      He: () => PT,
      Ib: () => dT.X,
      Jc: () => dT.rb,
      Je: () => Dw,
      K: () => dT.u,
      Kd: () => dT.qc,
      Lb: () => mw,
      Md: () => rT,
      N: () => Tw,
      Nc: () => dT.tb,
      Nd: () => ST,
      Ne: () => BT,
      Oc: () => dT.vb,
      Pb: () => dT.bb,
      Pc: () => dT.Bb,
      Q: () => dT.x,
      Qd: () => Vw,
      Rc: () => Sw,
      S: () => IT,
      Tb: () => yT.d,
      Ud: () => sT,
      V: () => dT.F,
      Vb: () => UT,
      Vc: () => Ww,
      W: () => dT.H,
      Xb: () => qT,
      Yd: () => pT,
      Z: () => dT.J,
      Zc: () => xw,
      Zd: () => zT,
      ab: () => hT,
      ae: () => JT,
      bb: () => DT,
      bc: () => gT,
      bd: () => dT.Hb,
      cb: () => dT.M,
      cd: () => dT.Lb,
      d: () => dw,
      e: () => RT,
      ec: () => dT.fb,
      f: () => FT,
      fb: () => dT.O,
      fd: () => HT,
      fe: () => nT,
      h: () => hw,
      he: () => CT,
      ib: () => aT,
      ic: () => ET,
      jd: () => dT.Ub,
      je: () => OT,
      k: () => lT,
      l: () => XT,
      ld: () => dT.Wb,
      m: () => dT.j,
      mb: () => Yw,
      mc: () => fT,
      me: () => ow,
      ob: () => VT,
      oc: () => Gw,
      od: () => dT.Yb,
      p: () => Fw,
      pe: () => Aw,
      r: () => eT,
      sb: () => dT.Q,
      sc: () => MT,
      sd: () => dT.bc,
      tc: () => Bw,
      te: () => uT,
      v: () => xT,
      ve: () => ZT,
      wb: () => vT,
      wd: () => dT.dc,
      xc: () => yT.h,
      xd: () => dT.ec,
      xe: () => jT,
      y: () => iT,
      z: () => Rw,
      zb: () => ww,
      ze: () => KT
    });
    var dT = NT(7252),
      yT = NT(4046);
    const rT = Math.round(1e3 / dT.qc),
      xT = 4,
      YT = 2;

    function GT() {
      return crypto.getRandomValues(new Uint32Array(YT))
    }
    const oT = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      VT = 16,
      hT = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      mT = 3,
      WT = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function BT(TT) {
      return (TT.nametagsHidden ? kT.NametagsHidden : 0) | (TT.crouchToggle ? kT.CrouchToggle : 0) | (TT.bhopDisabled ? kT.BhopDisabled : 0) | (TT.disableBobbing ? kT.DisableBobbing : 0) | (null !== TT.ezTowering ? kT.EzTowering : 0) | ("jump" === TT.ezTowering ? kT.EzTowerJump : 0) | (TT.ezBridging ? kT.EzBridging : 0) | (TT.showChunkBorders ? kT.ShowChunkBorders : 0) | (TT.touchWalk ? kT.TouchWalk : 0) | (TT.edgeGuard ? kT.EdgeGuard : 0) | (TT.plainOthers ? kT.PlainOthers : 0)
    }
    const FT = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      RT = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      ST = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      AT = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      DT = 5,
      MT = 4294967295;

    function uT(TT) {
      const wT = {
        off: 0,
        lit: WT.CellLight,
        all: WT.CellLight | WT.CellLightUnlit
      } [TT.cellLight];
      return (TT.showFog ? WT.ShowFog : 0) | (TT.lighting ? WT.Lighting : 0) | (TT.chunkFade ? WT.ChunkFade : 0) | wT
    }
    const fT = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      kT = {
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
        PlainOthers: 2048,
        All: 4095
      },
      XT = {
        Release: 1,
        KeepTouches: 2
      },
      UT = {
        Point: 1,
        Stamped: 2
      },
      lT = {
        Add: 1,
        Clear: 2
      },
      bT = 1,
      gT = 8,
      eT = 16777215,
      LT = 4,
      ET = {
        Resume: 1
      },
      iT = {
        Held: 1
      };

    function cT(TT, wT) {
      return (TT | wT << 8) >>> 0
    }

    function KT(TT) {
      return 255 & TT
    }

    function jT(TT) {
      return TT >>> 8
    }

    function PT(TT) {
      return TT + 3 & -4
    }
    const qT = 16777216,
      zT = 20;
    const sT = 8,
      aT = 8,
      pT = 16777216,
      nT = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      vT = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      JT = 16,
      OT = {
        Lost: 0,
        Gone: 1
      },
      CT = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function ZT(TT) {
      return TT === CT.WorldgenSeed || TT === CT.Generate
    }
    const IT = 4,
      tT = 99,
      QT = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      HT = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      Tw = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      ww = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      Nw = 12,
      dw = 16,
      yw = 4,
      rw = 12,
      xw = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      Yw = 4,
      Gw = 8,
      ow = 8,
      Vw = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      hw = {
        Crit: 1,
        HitSelf: 2
      },
      mw = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      Ww = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      Bw = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      Fw = 12,
      Rw = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      Sw = 67108864;

    function Aw(TT) {
      for (const [wT, NT] of Object.entries(dT.q))
        if (NT === TT) return wT;
      return `Unknown${TT}`
    }

    function Dw(TT) {
      return {
        status: TT[dT.O.Status],
        lastError: TT[dT.O.LastError],
        lastErrorDetail: TT[dT.O.LastErrorDetail],
        errorCount: TT[dT.O.ErrorCount],
        frameIndex: TT[dT.O.FrameIndex],
        tickIndex: TT[dT.O.TickIndex],
        renderPending: TT[dT.O.RenderPending],
        firstView: TT[dT.O.FirstView],
        chunksCancelled: TT[dT.O.ChunksCancelled]
      }
    }
  },
  7241: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT,
      e: () => rT,
      i: () => yT
    });
    var dT = NT(7249);

    function yT(TT) {
      return "none" !== TT
    }

    function rT(TT, wT) {
      if (!TT) return "none";
      switch (wT) {
        case dT.Z.Drawn:
          return "drawn";
        case dT.Z.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function xT(TT) {
      return "drawn" === TT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);