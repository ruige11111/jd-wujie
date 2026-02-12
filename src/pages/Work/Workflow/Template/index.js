import React, { useEffect, useRef, useState } from 'react'
import { Button, Modal } from 'antd'
import { PlusOutlined, BarsOutlined, UserOutlined, TeamOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import styles from './index.less'
import total from '@/less/index.less'
import { ReactComponent as BookIcon } from "@/assets/work/book.svg"
import Content from "./components/Content"
import { workflowTemplateSave } from '@/api/workflowTemplate'

/**
 * Workflow 模板页
 */
const Template = () => {
  const handleCreate = () => {
    workflowTemplateSave({
      name: '测试创建',
      tags: '智能,oxygen,商品',
      metaData: JSON.stringify({
        "name": "main",
        "nodes": [
          {
            "parameters": {
              "httpMethod": "POST",
              "path": "upload-excel",
              "responseMode": "responseNode",
              "options": {}
            },
            "id": "cb4909ed-421f-45d1-b353-3ef65693a5c0",
            "name": "上传 Excel 文件",
            "type": "n8n-nodes-base.webhook",
            "position": [
              -896,
              80
            ],
            "webhookId": "1496d3c3-e320-4f29-bf68-6b542d89429d",
            "typeVersion": 2.1
          },
          {
            "parameters": {
              "jsCode": "const batchSize = 5000;\nconst { fileId, filePath, resultFilePath, totalRows, sheetName } = $input.first().json;\nconst batches = [];\n\n// 假设第1行是表头，数据从第2行开始\nconst dataStartRow = 2;\nconst actualDataRows = totalRows - 1; // 减去表头行\n\nfor (let i = 0; i < actualDataRows; i += batchSize) {\n  const dataStartIndex = i;\n  const dataEndIndex = Math.min(i + batchSize - 1, actualDataRows - 1);\n  \n  batches.push({\n    json: {\n      fileId: fileId,\n      filePath: filePath,\n      resultFilePath: resultFilePath,\n      sheetName: sheetName,\n      headerRow: 1,                    // 表头始终是第1行\n      startRow: dataStartIndex + dataStartRow,  // 数据开始行\n      endRow: dataEndIndex + dataStartRow,      // 数据结束行\n      totalRows: totalRows,\n      batchNumber: Math.floor(i / batchSize) + 1,\n      totalBatches: Math.ceil(actualDataRows / batchSize),\n      includeHeader: true              // 标识需要读取表头\n    }\n  });\n}\n\nreturn batches;"
            },
            "id": "bbf5e2d5-531b-485e-95e2-36a043d2f580",
            "name": "分批读取 Excel",
            "type": "n8n-nodes-base.code",
            "position": [
              -448,
              80
            ],
            "typeVersion": 2
          },
          {
            "parameters": {
              "workflowId": {
                "__rl": true,
                "mode": "list",
                "value": "UeIAd19oFiRkHFMa",
                "cachedResultUrl": "/workflow/UeIAd19oFiRkHFMa",
                "cachedResultName": "sub"
              },
              "workflowInputs": {
                "value": {
                  "endRow": "={{ $json.endRow }}",
                  "filePath": "={{ $json.filePath }}",
                  "startRow": "={{ $json.startRow }}",
                  "headerRow": "={{ $json.headerRow }}",
                  "totalRows": "={{ $json.totalRows }}",
                  "batchNumber": "={{ $json.batchNumber }}",
                  "includeHeader": "={{ $json.includeHeader }}",
                  "resultFilePath": "={{ $json.resultFilePath }}"
                },
                "schema": [
                  {
                    "id": "filePath",
                    "type": "string",
                    "display": true,
                    "required": false,
                    "displayName": "filePath",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "startRow",
                    "type": "number",
                    "display": true,
                    "required": false,
                    "displayName": "startRow",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "endRow",
                    "type": "number",
                    "display": true,
                    "required": false,
                    "displayName": "endRow",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "resultFilePath",
                    "type": "string",
                    "display": true,
                    "required": false,
                    "displayName": "resultFilePath",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "headerRow",
                    "type": "number",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "headerRow",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "totalRows",
                    "type": "number",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "totalRows",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "batchNumber",
                    "type": "number",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "batchNumber",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  },
                  {
                    "id": "includeHeader",
                    "type": "boolean",
                    "display": true,
                    "removed": false,
                    "required": false,
                    "displayName": "includeHeader",
                    "defaultMatch": false,
                    "canBeUsedToMatch": true
                  }
                ],
                "mappingMode": "defineBelow",
                "matchingColumns": [],
                "attemptToConvertTypes": false,
                "convertFieldsToString": true
              },
              "mode": "each",
              "options": {}
            },
            "id": "a0e9f0e5-d316-4ce0-9d09-ea9a43f4b169",
            "name": "调用子工作流处理",
            "type": "n8n-nodes-base.executeWorkflow",
            "position": [
              192,
              128
            ],
            "typeVersion": 1.3,
            "onError": "continueRegularOutput"
          },
          {
            "parameters": {
              "jsCode": "const fs = require('fs').promises;\nconst path = require('path');\nconst crypto = require('crypto');\nconst XLSX = require('xlsx');\n\nconst fileId = crypto.randomUUID();\nconst tempDir = '/home/export/Data/excel-uploads';\nawait fs.mkdir(tempDir, { recursive: true });\nconst filePath = path.join(tempDir, `${fileId}.xlsx`);\nconst resultFilePath = path.join(tempDir, `${fileId}_result.json`);\n\nconst buffer = await this.helpers.getBinaryDataBuffer(0, 'data');\nawait fs.writeFile(filePath, buffer);\nawait fs.writeFile(resultFilePath, '[]');\n\n// 使用更高效的方式获取行数\nconst workbook = XLSX.read(buffer, { \n  type: 'buffer', \n  sheetRows: 0  // 保持为0以获取完整范围信息\n});\n\nconst sheetName = workbook.SheetNames[0];\nconst worksheet = workbook.Sheets[sheetName];\n\n// 更高效的行数计算\nlet totalRows = 0;\nif (worksheet['!ref']) {\n  const range = XLSX.utils.decode_range(worksheet['!ref']);\n  totalRows = range.e.r + 1;\n} else {\n  // 如果没有!ref，可能是空工作表\n  totalRows = 0;\n}\n\nreturn [{\n  json: {\n    fileId: fileId,\n    filePath: filePath,\n    resultFilePath: resultFilePath,\n    totalRows: totalRows , \n    sheetName: sheetName\n  }\n}];"
            },
            "id": "879afbe5-6a51-4cab-9848-9542b0cf9f4e",
            "name": "保存文件到临时存储",
            "type": "n8n-nodes-base.code",
            "position": [
              -672,
              80
            ],
            "typeVersion": 2
          },
          {
            "parameters": {
              "jsCode": "const fs = require('fs');\nconst ExcelJS = require('exceljs');\nconst { createReadStream } = require('fs');\nconst { createInterface } = require('readline');\n\nconst inputPaths = $input.first().json.resultFilePath;\nconst resultFilePath = Array.isArray(inputPaths) ? inputPaths[0] : inputPaths;\n\n// 直接流式写入Excel\nconst workbook = new ExcelJS.stream.xlsx.WorkbookWriter({\n  filename: '/tmp/streaming_output.xlsx'\n});\n\nconst worksheet = workbook.addWorksheet('Results');\nlet isFirstRow = true;\nlet rowCount = 0;\n\nconst rl = createInterface({\n  input: createReadStream(resultFilePath),\n  crlfDelay: Infinity\n});\n\nfor await (const line of rl) {\n  if (!line.trim()) continue;\n  \n  try {\n    const data = JSON.parse(line);\n    \n    if (isFirstRow) {\n      // 添加表头\n      worksheet.addRow(Object.keys(data));\n      isFirstRow = false;\n    }\n    \n    // 直接流式写入数据行\n    worksheet.addRow(Object.values(data));\n    rowCount++;\n    \n    if (rowCount % 10000 === 0) {\n      console.log(`已流式写入 ${rowCount} 行`);\n    }\n    \n  } catch (err) {\n    console.warn(`跳过无效行: ${line.substring(0, 30)}...`);\n  }\n}\n\nawait workbook.commit();\n\n// 读取并返回结果\nconst buffer = await fs.promises.readFile('/tmp/streaming_output.xlsx');\nconst binaryData = await this.helpers.prepareBinaryData(buffer, 'processed_data.xlsx');\n\n// 清理临时文件\nawait fs.promises.unlink('/tmp/streaming_output.xlsx');\n\nreturn [{ \n  json: { rowsProcessed: rowCount, method: 'pure_streaming' }, \n  binary: { data: binaryData } \n}];"
            },
            "id": "7cfc50c8-0275-4d46-a3a6-b88fec53c164",
            "name": "生成最终 Excel",
            "type": "n8n-nodes-base.code",
            "position": [
              192,
              -64
            ],
            "typeVersion": 2
          },
          {
            "parameters": {
              "options": {
                "reset": false
              }
            },
            "id": "07fea100-ddbe-4ded-a56c-7d69354c97f7",
            "name": "顺序处理批次",
            "type": "n8n-nodes-base.splitInBatches",
            "position": [
              -224,
              80
            ],
            "typeVersion": 3
          },
          {
            "parameters": {
              "respondWith": "json",
              "responseBody": "{\n  \"result\": \"等待处理\"\n}",
              "options": {}
            },
            "id": "43fff18a-29a2-47fe-af54-0cc7217944f2",
            "name": "Respond to Webhook",
            "type": "n8n-nodes-base.respondToWebhook",
            "position": [
              -624,
              288
            ],
            "typeVersion": 1.4
          }
        ],
        "connections": {
          "分批读取 Excel": {
            "main": [
              [
                {
                  "node": "顺序处理批次",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "顺序处理批次": {
            "main": [
              [
                {
                  "node": "生成最终 Excel",
                  "type": "main",
                  "index": 0
                }
              ],
              [
                {
                  "node": "调用子工作流处理",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "上传 Excel 文件": {
            "main": [
              [
                {
                  "node": "保存文件到临时存储",
                  "type": "main",
                  "index": 0
                },
                {
                  "node": "Respond to Webhook",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "调用子工作流处理": {
            "main": [
              [
                {
                  "node": "顺序处理批次",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          },
          "保存文件到临时存储": {
            "main": [
              [
                {
                  "node": "分批读取 Excel",
                  "type": "main",
                  "index": 0
                }
              ]
            ]
          }
        },
        "settings": {
          "timezone": "America/New_York",
          "callerIds": "14, 18, 23",
          "callerPolicy": "workflowsFromSameOwner",
          "errorWorkflow": "VzqKEW0ShTXA5vPj",
          "availableInMCP": false,
          "executionOrder": "v1",
          "executionTimeout": 3600,
          "saveManualExecutions": true,
          "saveExecutionProgress": true,
          "timeSavedPerExecution": 0,
          "saveDataErrorExecution": "all",
          "saveDataSuccessExecution": "all"
        }
      }),
      detailInfo: '测试创建测试创建测试创建测试创建测试创建测试创建测试创建测试创建测试创建测试创建测试创建测试创建测试创建测试创建测试创建测试创建测试创建测试创建测试创建',
      shortDes: 'shortDes 测试创建测试创建',
      picUrl: 'https://storage.jd.com/jd.jme.avatar/5374E384BF494DCE66AC2FAB44257CA0.png'
    })


  }; // 后续：跳转「创建工作流」页面
  const handleHelp = () => { }; // 后续：打开「帮助文档」地址

  /*------------------------ 子渲染：标题区域 ------------------------*/
  const renderHeader = () => (
    <header className={styles.header}>
      {/* 左侧：标题 + 副标题 */}
      <div className={styles.left}>
        <h1 className={styles.title}>工作流</h1>
        <span className={styles.subtitle}>通过模型和工具重构流程</span>
      </div>

      {/* 右侧：操作按钮 */}
      <div className={styles.right}>
        <Button icon={<BookIcon />} onClick={handleHelp}>
          帮助文档
        </Button>

        <Button
          color="default"
          variant="solid"
          icon={<PlusOutlined />}
          onClick={handleCreate}
        >
          创建工作流
        </Button>
      </div>
    </header>
  );

  /*------------------------ 主渲染 ------------------------*/
  return (
    <section className={`${styles.workflow} ${total.work}`}>
      {renderHeader()}
      {/* 内容区：保持与原版一致，由 Content 组件自行管理数据 */}
      <Content />
    </section>
  );
};

export default Template

