import Foundation
import XCTest
#if canImport(UIKit)
import UIKit
#elseif canImport(AppKit)
import AppKit
#endif
@testable import BoldIcons

final class BoldIconsTests: XCTestCase {
    private var assetNames: Set<String> {
        Set(BoldIconName.allCases.flatMap { name in
            [BoldIcon(name), BoldIcon(name, size: 16)]
        }.map(\.assetName) + [BoldIcon.bookmark(saved: true).assetName])
    }

    func testIdentifiersAndVariants() {
        let all = BoldIconName.allCases
        XCTAssertEqual(Set(all.map { BoldIcon($0).assetName }).count, all.count)
        XCTAssertEqual(BoldIcon(.home).assetName, "bold-home")
        XCTAssertEqual(BoldIcon(.keyboard, size: 16).assetName, "bold-keyboard-compact")
        XCTAssertEqual(BoldIcon(.keyboard, size: 17).assetName, "bold-keyboard")
        XCTAssertEqual(BoldIcon(.play, size: 12).assetName, "bold-play")
        XCTAssertEqual(BoldIcon.bookmark(saved: true, size: 16).assetName, "bold-bookmark-saved")
        XCTAssertEqual(BoldIcon.bookmark(saved: false), BoldIcon(.bookmark))
    }
}

#if os(Linux)
extension BoldIconsTests {
    func testSourceAssetsMatchThePublicAPI() throws {
        let base = try XCTUnwrap(Bundle.module.resourceURL).appendingPathComponent("Bold.xcassets")
        let files = try FileManager.default.contentsOfDirectory(atPath: base.path)
        let folders = Set(files.filter { $0.hasSuffix(".imageset") })
        let names = assetNames
        XCTAssertEqual(Set(names.map { $0 + ".imageset" }), folders)
        for asset in names {
            let folder = base.appendingPathComponent(asset + ".imageset")
            let file = folder.appendingPathComponent(String(asset.dropFirst("bold-".count)) + ".svg")
            let svg = try String(contentsOf: file, encoding: .utf8)
            XCTAssertTrue(svg.contains("viewBox=\"0 0 24 24\""), asset)
        }
    }
}
#elseif canImport(UIKit) || canImport(AppKit)
extension BoldIconsTests {
    @MainActor
    func testCompiledTemplates() async throws {
        let bundle = Bundle.module
        guard bundle.url(forResource: "Assets", withExtension: "car") != nil else {
            throw XCTSkip("Run with Xcode to compile the asset catalogue.")
        }
        for asset in assetNames {
            #if canImport(UIKit)
            let image = try XCTUnwrap(UIImage(named: asset, in: bundle, compatibleWith: nil), asset)
            XCTAssertEqual(image.renderingMode, .alwaysTemplate, asset)
            #else
            let image = try XCTUnwrap(bundle.image(forResource: NSImage.Name(asset)), asset)
            XCTAssertTrue(image.isTemplate, asset)
            #endif
            XCTAssertGreaterThan(image.size.width, 0, asset)
            XCTAssertEqual(image.size.width, image.size.height, asset)
        }
    }
}
#endif
