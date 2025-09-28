const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

async function createTestUser() {
  console.log('🚀 Iniciando criação do usuário de teste...');

  // Configurar cliente Supabase com service role key para operações administrativas
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    console.error('❌ Variáveis de ambiente do Supabase não encontradas');
    console.log('NEXT_PUBLIC_SUPABASE_URL:', supabaseUrl ? '✓' : '❌');
    console.log('SUPABASE_SERVICE_ROLE_KEY:', supabaseServiceKey ? '✓' : '❌');
    process.exit(1);
  }

  console.log('✅ Variáveis de ambiente carregadas');
  console.log('📡 URL do Supabase:', supabaseUrl);

  // Criar cliente com service role key (pode criar usuários)
  const supabase = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });

  console.log('✅ Cliente Supabase configurado');

  // Dados do usuário de teste
  const testUserData = {
    email: 'aluno.teste@doctorquest.com.br',
    password: 'TesteAluno123!',
    email_confirm: true,
    user_metadata: {
      name: 'Aluno de Teste',
      role: 'student',
      created_by: 'system',
      purpose: 'testing'
    }
  };

  try {
    console.log('👤 Criando usuário de teste...');
    console.log('📧 Email:', testUserData.email);

    // Criar usuário via Admin API
    const { data: user, error: createError } = await supabase.auth.admin.createUser({
      email: testUserData.email,
      password: testUserData.password,
      email_confirm: testUserData.email_confirm,
      user_metadata: testUserData.user_metadata
    });

    if (createError) {
      if (createError.message.includes('already registered')) {
        console.log('⚠️ Usuário já existe. Tentando obter dados...');

        // Tentar obter usuário existente
        const { data: existingUsers, error: listError } = await supabase.auth.admin.listUsers();

        if (listError) {
          console.error('❌ Erro ao listar usuários:', listError.message);
          return;
        }

        const existingUser = existingUsers.users.find(u => u.email === testUserData.email);

        if (existingUser) {
          console.log('✅ Usuário encontrado:', existingUser.id);
          console.log('📧 Email:', existingUser.email);
          console.log('📅 Criado em:', existingUser.created_at);
          console.log('✅ Email confirmado:', existingUser.email_confirmed_at ? 'Sim' : 'Não');

          // Atualizar metadados se necessário
          const { data: updatedUser, error: updateError } = await supabase.auth.admin.updateUserById(
            existingUser.id,
            {
              user_metadata: {
                ...existingUser.user_metadata,
                ...testUserData.user_metadata,
                updated_at: new Date().toISOString()
              }
            }
          );

          if (updateError) {
            console.error('⚠️ Erro ao atualizar metadados:', updateError.message);
          } else {
            console.log('✅ Metadados atualizados');
          }

          return existingUser;
        }
      } else {
        console.error('❌ Erro ao criar usuário:', createError.message);
        return;
      }
    }

    if (user) {
      console.log('✅ Usuário criado com sucesso!');
      console.log('👤 ID:', user.user.id);
      console.log('📧 Email:', user.user.email);
      console.log('📅 Criado em:', user.user.created_at);
      console.log('✅ Email confirmado:', user.user.email_confirmed_at ? 'Sim' : 'Não');

      return user.user;
    }

  } catch (error) {
    console.error('❌ Erro inesperado:', error.message);
    return;
  }
}

async function createUserProfile(userId) {
  console.log('📋 Criando perfil do usuário...');

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  // Dados do perfil do aluno
  const profileData = {
    user_id: userId,
    specialty: 'Medicina Geral',
    registration_number: null,
    institution: 'Universidade de Teste',
    experience_level: 'medical_student',
    language: 'pt-BR',
    timezone: 'America/Sao_Paulo',
    theme: 'light',
    notifications_email: true,
    notifications_push: true,
    notifications_course_updates: true,
    notifications_achievement_unlocks: true,
    notifications_quiz_reminders: true
  };

  try {
    // Verificar se tabela user_profiles existe
    const { data: existingProfile, error: checkError } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (checkError && checkError.code !== 'PGRST116') {
      console.log('⚠️ Tabela user_profiles pode não existir ainda:', checkError.message);
      console.log('📝 Perfil será configurado quando as tabelas forem criadas');
      return;
    }

    if (existingProfile) {
      console.log('✅ Perfil já existe para este usuário');
      return existingProfile;
    }

    // Criar perfil
    const { data: profile, error: createError } = await supabase
      .from('user_profiles')
      .insert([profileData])
      .select()
      .single();

    if (createError) {
      console.log('⚠️ Erro ao criar perfil (tabela pode não existir):', createError.message);
      console.log('📝 Perfil será configurado quando as tabelas forem criadas');
      return;
    }

    console.log('✅ Perfil criado com sucesso!');
    console.log('🎓 Nível:', profileData.experience_level);
    console.log('🏥 Instituição:', profileData.institution);

    return profile;

  } catch (error) {
    console.log('⚠️ Erro ao criar perfil (esperado se tabelas não existem):', error.message);
    console.log('📝 Perfil será configurado quando as tabelas forem criadas');
  }
}

async function createUserSubscription(userId) {
  console.log('💳 Criando assinatura de teste...');

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  // Dados da assinatura de teste (acesso completo por tempo indeterminado)
  const subscriptionData = {
    user_id: userId,
    status: 'active',
    plan_type: 'premium',
    started_at: new Date().toISOString(),
    expires_at: new Date(Date.now() + (365 * 24 * 60 * 60 * 1000)).toISOString(), // 1 ano
    current_period_end: new Date(Date.now() + (365 * 24 * 60 * 60 * 1000)).toISOString()
  };

  try {
    // Verificar se tabela user_subscriptions existe
    const { data: existingSubscription, error: checkError } = await supabase
      .from('user_subscriptions')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (checkError && checkError.code !== 'PGRST116') {
      console.log('⚠️ Tabela user_subscriptions pode não existir ainda:', checkError.message);
      console.log('💳 Assinatura será configurada quando as tabelas forem criadas');
      return;
    }

    if (existingSubscription) {
      console.log('✅ Assinatura já existe para este usuário');
      return existingSubscription;
    }

    // Criar assinatura
    const { data: subscription, error: createError } = await supabase
      .from('user_subscriptions')
      .insert([subscriptionData])
      .select()
      .single();

    if (createError) {
      console.log('⚠️ Erro ao criar assinatura (tabela pode não existir):', createError.message);
      console.log('💳 Assinatura será configurada quando as tabelas forem criadas');
      return;
    }

    console.log('✅ Assinatura criada com sucesso!');
    console.log('💎 Plano:', subscriptionData.plan_type);
    console.log('📅 Expira em:', subscriptionData.expires_at.split('T')[0]);

    return subscription;

  } catch (error) {
    console.log('⚠️ Erro ao criar assinatura (esperado se tabelas não existem):', error.message);
    console.log('💳 Assinatura será configurada quando as tabelas forem criadas');
  }
}

// Executar script
async function main() {
  console.log('🎯 CRIAÇÃO DE USUÁRIO DE TESTE - DOCTORQUEST');
  console.log('================================================');

  const user = await createTestUser();

  if (user) {
    console.log('\n📋 CRIANDO PERFIL E ASSINATURA...');
    await createUserProfile(user.id);
    await createUserSubscription(user.id);

    console.log('\n🎉 USUÁRIO DE TESTE CRIADO COM SUCESSO!');
    console.log('========================================');
    console.log('📧 Email: aluno.teste@doctorquest.com.br');
    console.log('🔑 Senha: TesteAluno123!');
    console.log('👤 ID:', user.id);
    console.log('🎭 Tipo: Aluno de teste');
    console.log('⏰ Acesso: Por tempo indeterminado');
    console.log('');
    console.log('🔗 URLs para teste:');
    console.log('- Local: http://localhost:9000/auth/login');
    console.log('- AWS: https://master.dop9c1coq042n.amplifyapp.com/auth/login');
    console.log('- Vercel: (URL será definida no primeiro deploy)');
    console.log('');
    console.log('⚠️ IMPORTANTE:');
    console.log('- Usuário criado apenas no Supabase Auth');
    console.log('- Perfil e assinatura serão criados quando tabelas existirem');
    console.log('- Credenciais funcionam em todos os ambientes');
    console.log('- Para testes de desenvolvimento e produção');
  }
}

main().catch(console.error);