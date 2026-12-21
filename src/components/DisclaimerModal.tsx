import { Info, X } from 'lucide-react';

interface DisclaimerModalProps {
  open: boolean;
  showIcpFiling: boolean;
  onClose: () => void;
}

export function DisclaimerModal({ open, showIcpFiling, onClose }: DisclaimerModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 font-sans-ui backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#8b6c48]/30 bg-[#faf6ec] p-5 text-[#2c241b] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between border-b border-[#8b6c48]/20 pb-3">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-[#9a3412]" />
            <h2 className="font-serif text-base font-semibold">地图说明与免责声明</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-[#6d5b47] transition hover:bg-[#8b6c48]/15 hover:text-[#2c241b]"
            aria-label="关闭声明"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3 text-xs leading-relaxed text-[#4a3a28]">
          <p>
            <strong className="text-[#2c241b]">1. 非标准测绘地图声明：</strong>
            本项目（ChronoAtlas · 舆图纪年）为个人开源非营利历史科普与学习项目，底图仅保留自然海陆、河流与湖泊要素，
            <strong>并非标准测绘地图</strong>，不代表现代国家疆域、国界线或任何政治立场。
          </p>
          <p>
            <strong className="text-[#2c241b]">2. 历史疆域示意说明：</strong>
            历代政权控制范围与边疆形态在不同时期及学术研究中存在多种界定，图中疆域边界仅作宏观历史演变示意。如需严谨地理与测绘参考，请以国家自然资源部标准地图服务及权威学术专著（如谭其骧主编《中国历史地图集》）为准。
          </p>
          <div>
            <strong className="text-[#2c241b]">3. 开源数据来源与许可署名：</strong>
            <ul className="mt-1 list-disc space-y-1 pl-4">
              <li>
                自然地理底图：
                <a
                  href="https://www.naturalearthdata.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-[#8b6c48]/50 hover:text-[#9a3412]"
                >
                  Natural Earth
                </a>
                （Public Domain）
              </li>
              <li>
                历史疆域切片：
                <a
                  href="https://github.com/aourednik/historical-basemaps"
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-[#8b6c48]/50 hover:text-[#9a3412]"
                >
                  historical-basemaps
                </a>
                （GPL-3.0）
              </li>
              <li>
                历史地理学术参考：
                <a
                  href="https://dataverse.harvard.edu/dataverse/chgis_v6"
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-[#8b6c48]/50 hover:text-[#9a3412]"
                >
                  CHGIS v6
                </a>
                （Harvard / 复旦大学）
              </li>
            </ul>
          </div>
          <p className="text-[#6d5b47]">
            如发现史实、地名或标注疏漏，欢迎点击右侧详情面板中的「纠错反馈」提交指正。
          </p>
          {showIcpFiling && (
            <p className="border-t border-[#8b6c48]/15 pt-2 text-[11px] text-[#6d5b47]">
              网站备案：
              <a
                href="https://beian.miit.gov.cn/"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-[#8b6c48]/50 hover:text-[#9a3412]"
              >
                豫ICP备16006678号
              </a>
            </p>
          )}
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#2c241b] px-4 py-1.5 text-xs font-medium text-[#faf6ec] transition hover:bg-[#4a3a28]"
          >
            我知道了
          </button>
        </div>
      </div>
    </div>
  );
}
