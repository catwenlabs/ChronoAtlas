import { useState } from 'react';
import { X, Check, Copy, Flag } from 'lucide-react';
import { Epoch, SelectedItem } from '../types/history';

interface FeedbackModalProps {
  open: boolean;
  epoch: Epoch;
  selected: SelectedItem | null;
  onClose: () => void;
}

const ISSUE_TYPES = ['疆域边界误差', '纪年/时间有误', '古地名/坐标偏差', '补充史料/新事件'];

export function FeedbackModal({ open, epoch, selected, onClose }: FeedbackModalProps) {
  const [issueType, setIssueType] = useState(ISSUE_TYPES[0]);
  const [note, setNote] = useState('');
  const [sourceRef, setSourceRef] = useState('');
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const targetLabel = selected
    ? selected.type === 'polity'
      ? `政权：${selected.polity.nameZh}`
      : selected.type === 'event'
        ? `事件：${selected.event.nameZh}`
        : `路线：${selected.route.nameZh}`
    : `时代概览：${epoch.dynastyShort}（${epoch.label}）`;

  const reportText = [
    `【舆图纪年 · 史料纠错/补充】`,
    `时间节点：${epoch.label} · ${epoch.dynastyShort}`,
    `关联对象：${targetLabel}`,
    `问题类型：${issueType}`,
    `具体说明：${note || '（未填写）'}`,
    `参考出处：${sourceRef || '（未填写）'}`,
    `当前页面：${window.location.href}`,
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2c241b]/45 p-4 font-sans-ui backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl border border-[#8b6c48]/35 bg-[#faf6ec] p-5 shadow-2xl">
        <div className="mb-3 flex items-center justify-between border-b border-[#8b6c48]/20 pb-3">
          <div className="flex items-center gap-2">
            <Flag className="h-4 w-4 text-[#b83b2a]" />
            <h3 className="font-serif-title text-base font-bold text-[#2c241b]">
              史料纠错与内容补充
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-[#7c5c3b] hover:bg-[#efe6d2]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3 text-xs">
          <div className="rounded-lg border border-[#8b6c48]/20 bg-[#f4ecdc] px-3 py-2 text-[#4a3a28]">
            <div>
              <span className="font-semibold text-[#7c5c3b]">当前时期：</span>
              {epoch.label} · {epoch.dynastyShort}
            </div>
            <div className="mt-0.5 truncate">
              <span className="font-semibold text-[#7c5c3b]">定位目标：</span>
              {targetLabel}
            </div>
          </div>

          <div>
            <div className="mb-1.5 font-medium text-[#5c4832]">问题类型</div>
            <div className="flex flex-wrap gap-1.5">
              {ISSUE_TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setIssueType(t)}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] transition ${
                    issueType === t
                      ? 'border-[#b83b2a] bg-[#b83b2a] text-white'
                      : 'border-[#8b6c48]/25 bg-white/70 text-[#4a3a28] hover:bg-[#efe6d2]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block font-medium text-[#5c4832]">纠错或补充内容</label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="例如：西汉西域都护府治所乌垒城建议微调至..."
              className="w-full rounded-xl border border-[#8b6c48]/25 bg-white/80 p-2.5 text-xs text-[#2c241b] placeholder:text-[#9c8a72] focus:border-[#b83b2a] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block font-medium text-[#5c4832]">
              参考史料 / 学术出处（选填）
            </label>
            <input
              type="text"
              value={sourceRef}
              onChange={(e) => setSourceRef(e.target.value)}
              placeholder="例如：《中国历史地图集》第二册 / CHGIS v6 /《汉书》"
              className="w-full rounded-xl border border-[#8b6c48]/25 bg-white/80 px-2.5 py-2 text-xs text-[#2c241b] placeholder:text-[#9c8a72] focus:border-[#b83b2a] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#8b6c48]/25 px-3 py-1.5 text-xs text-[#5c4832] hover:bg-[#efe6d2]"
            >
              取消
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded-lg bg-[#2c241b] px-3.5 py-1.5 text-xs font-medium text-[#faf6ec] transition hover:bg-[#463829]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? '已复制纠错单' : '复制结构化纠错单'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
