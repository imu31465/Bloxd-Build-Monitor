export const id = 125;
export const ids = [125, 126];
export const modules = {
  7782: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      $b: () => fw,
      A: () => dw,
      B: () => jw,
      Bb: () => kw,
      Eb: () => rw,
      F: () => pw,
      G: () => Fw,
      Gb: () => Jw,
      Hb: () => Rw,
      Ib: () => xw,
      J: () => uw,
      M: () => Aw,
      Mb: () => Cw,
      Ob: () => Gw,
      P: () => PP,
      Qb: () => gw,
      S: () => ew,
      T: () => Qw,
      Tb: () => Ww,
      X: () => tw,
      Xb: () => Bw,
      _: () => Kw,
      bb: () => ow,
      cc: () => vw,
      d: () => sw,
      eb: () => lw,
      fc: () => Vw,
      g: () => nw,
      hb: () => Lw,
      ic: () => yw,
      j: () => bw,
      kc: () => Ow,
      lb: () => Zw,
      n: () => aw,
      nb: () => Ew,
      nc: () => Tw,
      o: () => Nw,
      pb: () => zw,
      pc: () => Mw,
      qc: () => mw,
      r: () => hw,
      rc: () => Iw,
      t: () => qw,
      tb: () => Sw,
      v: () => Xw,
      vc: () => Dw,
      w: () => Hw,
      wb: () => iw,
      xb: () => Yw,
      xc: () => wP
    });
    const Fw = 32,
      Dw = 33.333333333333336,
      uw = {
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
      jw = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      pw = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      ow = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Lw = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Kw = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      tw = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      ew = 14,
      Qw = {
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
      hw = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      Ew = 8,
      Zw = 1,
      gw = {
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
      Ww = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      nw = 6,
      sw = 1,
      aw = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Aw = {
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
      lw = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      dw = {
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
      Hw = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      qw = 4,
      Mw = 4,
      mw = 65535,
      fw = {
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
      Bw = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      zw = 88,
      Yw = 0,
      Sw = 24,
      iw = 48,
      kw = 80,
      xw = {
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
      Gw = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      vw = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Cw = {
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
      yw = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      Rw = 65535,
      Ow = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Tw = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Jw = 2,
      Vw = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      rw = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Iw = {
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
      Xw = {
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
      Nw = {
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
      bw = 8,
      wP = {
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
      PP = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7773: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      $b: () => Bw,
      $c: () => Fw.ic,
      $d: () => nP,
      Ac: () => Fw.xb,
      Bd: () => tP,
      Be: () => hw,
      C: () => gP,
      Db: () => uP,
      Dc: () => Fw.Bb,
      E: () => bw,
      Eb: () => Fw.T,
      Ec: () => Fw.Hb,
      Ed: () => Cw,
      Gc: () => WP,
      Gd: () => Rw,
      H: () => Fw.o,
      Hb: () => QP,
      Hc: () => hP,
      Id: () => vw,
      J: () => Lw,
      Kc: () => pP,
      Lb: () => Fw.bb,
      Ld: () => Jw,
      N: () => Fw.r,
      Nc: () => Fw.Ib,
      Oc: () => Fw.Mb,
      P: () => PP,
      Pb: () => Dw.h,
      Qc: () => Fw.Ob,
      Qd: () => Ow,
      R: () => Fw.t,
      Sc: () => wP,
      Sd: () => rw,
      T: () => Xw,
      Tb: () => Hw,
      U: () => Fw.A,
      W: () => Fw.B,
      Wc: () => Fw.Xb,
      Wd: () => Vw,
      Xb: () => Gw,
      Xc: () => Fw.$b,
      Y: () => Fw.F,
      Yc: () => Fw.cc,
      _: () => tw,
      _d: () => KP,
      ad: () => Fw.kc,
      bc: () => mw,
      cb: () => nw,
      cc: () => Fw.eb,
      d: () => DP,
      db: () => Fw.G,
      dc: () => zw,
      de: () => aw,
      ec: () => Aw,
      ed: () => Fw.nc,
      f: () => Zw,
      gc: () => LP,
      ge: () => Iw,
      hb: () => Fw.J,
      ic: () => sw,
      id: () => ew,
      ie: () => kw,
      j: () => Ew,
      jb: () => yw,
      k: () => eP,
      kc: () => EP,
      lc: () => Dw.m,
      le: () => iw,
      m: () => qw,
      mb: () => oP,
      md: () => Mw,
      nc: () => Ww,
      nd: () => Fw.pc,
      oc: () => jP,
      p: () => dw,
      pb: () => Kw,
      pe: () => Sw,
      q: () => Fw.j,
      qb: () => Fw.M,
      qd: () => Fw.qc,
      rd: () => Fw.vc,
      sc: () => Fw.pb,
      te: () => ow,
      u: () => ZP,
      ub: () => Tw,
      v: () => fw,
      vb: () => UP,
      vc: () => Fw.tb,
      vd: () => uw,
      w: () => jw,
      wb: () => Nw,
      wc: () => Fw.wb,
      we: () => xw,
      xe: () => sP,
      yb: () => Fw.S,
      yd: () => gw,
      z: () => Yw,
      zb: () => FP
    });
    var Fw = Uw(7782),
      Dw = Uw(4302);
    const uw = Math.round(1e3 / Fw.vc),
      jw = 4,
      pw = 2;

    function ow() {
      return crypto.getRandomValues(new Uint32Array(pw))
    }
    const Lw = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Kw = 16,
      tw = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      ew = 3,
      Qw = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function hw(ww) {
      return (ww.nametagsHidden ? lw.NametagsHidden : 0) | (ww.crouchToggle ? lw.CrouchToggle : 0) | (ww.bhopDisabled ? lw.BhopDisabled : 0) | (ww.disableBobbing ? lw.DisableBobbing : 0) | (ww.ezTowering ? lw.EzTowering | lw.EzTowerJump : 0) | (ww.ezBridging ? lw.EzBridging : 0) | (ww.showChunkBorders ? lw.ShowChunkBorders : 0) | (ww.touchWalk ? lw.TouchWalk : 0) | (ww.edgeGuard ? lw.EdgeGuard : 0) | (ww.plainOthers ? lw.PlainOthers : 0)
    }
    const Ew = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      Zw = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      gw = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      Ww = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      nw = 5,
      sw = 4294967295;

    function aw(ww) {
      const Pw = {
        off: 0,
        lit: Qw.CellLight,
        all: Qw.CellLight | Qw.CellLightUnlit
      } [ww.cellLight];
      return (ww.showFog ? Qw.ShowFog : 0) | (ww.lighting ? Qw.Lighting : 0) | (ww.chunkFade ? Qw.ChunkFade : 0) | Pw
    }
    const Aw = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      lw = {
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
      dw = {
        Release: 1,
        KeepTouches: 2
      },
      Hw = {
        Point: 1,
        Stamped: 2
      },
      qw = {
        Add: 1,
        Clear: 2
      },
      Mw = 1,
      mw = 8,
      fw = 16777215,
      Bw = 4,
      zw = {
        Resume: 1
      },
      Yw = {
        Held: 1
      };

    function Sw(ww, Pw) {
      return (ww | Pw << 8) >>> 0
    }

    function iw(ww) {
      return 255 & ww
    }

    function kw(ww) {
      return ww >>> 8
    }

    function xw(ww) {
      return ww + 3 & -4
    }
    const Gw = 16777216,
      vw = 20;
    const Cw = 8,
      yw = 8,
      Rw = 16777216,
      Ow = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      Tw = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      Jw = 16,
      Vw = {
        Lost: 0,
        Gone: 1
      },
      rw = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function Iw(ww) {
      return ww === rw.WorldgenSeed || ww === rw.Generate
    }
    const Xw = 4,
      Nw = 99,
      bw = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      wP = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      PP = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      UP = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      FP = 12,
      DP = 16,
      uP = 4,
      jP = 12,
      pP = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      oP = 4,
      LP = 8,
      KP = 8,
      tP = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      eP = {
        Crit: 1,
        HitSelf: 2
      },
      QP = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      hP = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      EP = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      ZP = 12,
      gP = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      WP = 67108864;

    function nP(ww) {
      for (const [Pw, Uw] of Object.entries(Fw.o))
        if (Uw === ww) return Pw;
      return `Unknown${ww}`
    }

    function sP(ww) {
      return {
        status: ww[Fw.J.Status],
        lastError: ww[Fw.J.LastError],
        lastErrorDetail: ww[Fw.J.LastErrorDetail],
        errorCount: ww[Fw.J.ErrorCount],
        frameIndex: ww[Fw.J.FrameIndex],
        tickIndex: ww[Fw.J.TickIndex],
        renderPending: ww[Fw.J.RenderPending],
        firstView: ww[Fw.J.FirstView],
        chunksCancelled: ww[Fw.J.ChunksCancelled]
      }
    }
  },
  7767: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      g: () => uw,
      k: () => Dw
    });
    var Fw = Uw(7773);

    function Dw(ww) {
      return "none" !== ww
    }

    function uw(ww, Pw) {
      if (!ww) return "none";
      switch (Pw) {
        case Fw.Y.Drawn:
          return "drawn";
        case Fw.Y.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function jw(ww) {
      return "drawn" === ww
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);