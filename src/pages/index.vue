<template>
  <div class="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
    <a-spin :spinning="loading" :tip="spinner">
      <div class="sm:mx-auto sm:w-full sm:max-w-3xl">
        <div class="text-center">
          <h1 class="text-3xl font-extrabold text-gray-900">智能问卷质量诊断工具</h1>
          <p class="mt-2 text-sm text-gray-600">在问卷投放前快速发现潜在问题，提升问卷设计质量</p>
        </div>

        <div class="mt-8 bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <a-form :model="formState" ref="formRef" @finish="onFinish" layout="vertical">
            <a-form-item label="问卷标题" name="title" :rules="[{ required: true, message: '请输入问卷标题' }]">
              <a-input v-model:value="formState.title" placeholder="请输入问卷标题" />
            </a-form-item>
            <a-form-item label="问卷内容" name="content" :rules="[{ required: true, message: '请输入问卷内容' }]" class="mt-3">
              <a-textarea v-model:value="formState.content" placeholder="请粘贴问卷内容，支持Markdown格式" :rows="12" />
            </a-form-item>

            <a-form-item label="问卷类型" name="type" class="mt-3">
              <a-select v-model:value="formState.type" placeholder="请选择问卷类型">
                <a-select-option v-for="item in typeList" :key="item.value" :value="item.value">{{ item.label
                }}</a-select-option>
              </a-select>
            </a-form-item>

            <div class="flex justify-end mt-3">
              <a-button type="primary" html-type="submit" :loading="loading" size="large">
                开始诊断
              </a-button>
            </div>
          </a-form>
        </div>
        <div class="mt-6 text-center text-sm text-gray-500">
          <p>示例：您可以粘贴以下测试问卷进行体验</p>
          <div class="mt-2 flex justify-center space-x-4">
            <a-button @click="loadSample(1)" size="small">加载样本1</a-button>
            <a-button @click="loadSample(2)" size="small">加载样本2</a-button>
          </div>
        </div>
      </div>
    </a-spin>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { message } from 'ant-design-vue';
import { useRouter } from 'vue-router';
import { AnalysisDto } from '@/dto/common.dto';
import { analysis } from '@/api/common.api';

const spinner = "问卷诊断中...";
const router = useRouter();
const loading = ref(false);

const typeList = [
  {
    label: '用户满意度问卷',
    value: '用户满意度问卷'
  },
  {
    label: '产品功能调研',
    value: '产品功能调研'
  },
  {
    label: '品牌认知调研',
    value: '品牌认知调研'
  },
  {
    label: '其他类型',
    value: '其他类型'
  }
]
const formRef = ref<any>(null);

const formState = ref<AnalysisDto>(new AnalysisDto());
formState.value.type = typeList[0].value;

const sample1 = `1. 您对我们的产品满意吗?
   A. 非常满意
   B. 满意
   C. 一般
   D. 不满意

2. 您觉得产品好用吗?
   A. 好用
   B. 不好用

3. 您的年龄是?
   A. 18-25岁
   B. 26-35岁
   C. 36-45岁
   D. 46-55岁
   E. 55岁以上

4. 您会推荐给朋友吗?
   A. 会
   B. 不会
   C. 可能会

5. 您对我们还有什么建议?
   (开放式问题)`;

const sample2 = `1. 您最常使用以下哪个功能?(单选)
   A. 功能A
   B. 功能B
   C. 功能C

2. 您希望我们新增哪些功能?(多选)
   A. 功能D
   B. 功能E
   C. 功能F
   D. 其他

3. 功能A对您有帮助吗?
   A. 有很大帮助
   B. 有一点帮助
   C. 没什么帮助
   D. 完全没帮助

4. 您每天使用产品多长时间?
   A. 少于1小时
   B. 1-2小时
   C. 2-3小时
   D. 3小时以上

5. 您的职业是?
   A. 学生
   B. 职场人士
   C. 自由职业者
   D. 其他`;

const loadSample = (num: number) => {
  if (num === 1) {
    formState.value.content = sample1;
    formState.value.title = '用户满意度问卷';
    formState.value.type = '用户满意度问卷';
  } else {
    formState.value.content = sample2;
    formState.value.title = '产品功能调研';
    formState.value.type = '产品功能调研';
  }
  formRef.value?.validate();
};

const onFinish = async (values: AnalysisDto) => {
  console.log('Received values of form:', values);
  loading.value = true;

  try {
    // 模拟API调用
    // await new Promise(resolve => setTimeout(resolve, 1500));

    // 调用API
    const res = await analysis(values);
    // 跳转到结果页
    router.push({
      path: '/result/' + res.id
    });
  } catch (error) {
    message.error('诊断失败，请稍后重试');
  } finally {
    loading.value = false;
  }
};
</script>

<style lang="scss" scoped>
// 可以添加自定义样式</style>